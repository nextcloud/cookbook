// SPDX-FileCopyrightText: 2026 Nextcloud cookbook contributors
//
// SPDX-License-Identifier: AGPL-3.0-only OR AGPL-3.0-or-later

/*
    The ingredientFractionRegExp is used to identify fractions in the string.
    This is used to exclude strings that contain fractions from being valid.
*/
const fractionRegExp =
    /^((\d+(?:\s+|(?=[\u00BC-\u00BE\u2150-\u215E])))?(?:([\u00BC-\u00BE\u2150-\u215E])|(\d+)\s*\/\s*(\d+))).*/u;

// Metric amounts are always written with decimals, even in kitchen mode.
const metricUnitRegExp =
    /^\s*(?:mg|g|gr|kg|ml|cl|dl|l|(?:milli|kilo)?grams?|(?:milli|centi|deci)?lit(?:er|re)s?)\b/iu;

const kitchenDenominators = [2, 3, 4, 8];

// Only used when the amount is exact, never to round to.
const exactKitchenDenominators = [6, 16];

const gcd = (a, b) => (b ? gcd(b, a % b) : a);

/*
    Writes an amount the way it is measured with US cups and spoons: an exact
    sixth or sixteenth is kept, anything else goes to the nearest half, third,
    quarter or eighth. Returns null when the amount is too small for that.
*/
function toKitchenFraction(amount) {
    let wholeNumberPart = Math.floor(amount);
    const rest = amount - wholeNumberPart;
    let denominator = exactKitchenDenominators.find(
        (candidate) =>
            Math.abs(rest * candidate - Math.round(rest * candidate)) < 1e-6,
    );
    let numerator = Math.round(rest * denominator);

    if (!denominator) {
        let smallestError = Infinity;
        kitchenDenominators.forEach((candidate) => {
            const candidateNumerator = Math.round(rest * candidate);
            const error = Math.abs(rest - candidateNumerator / candidate);
            // On a tie the smaller (earlier) denominator wins.
            if (error < smallestError - 1e-9) {
                smallestError = error;
                numerator = candidateNumerator;
                denominator = candidate;
            }
        });
    }

    if (numerator === denominator) {
        wholeNumberPart += 1;
        numerator = 0;
    }
    if (numerator === 0) {
        return wholeNumberPart ? `${wholeNumberPart}` : null;
    }

    const div = gcd(numerator, denominator);
    const fraction = `${numerator / div}/${denominator / div}`;
    return wholeNumberPart ? `${wholeNumberPart} ${fraction}` : fraction;
}

// Two decimals without trailing zeros. Tiny amounts keep one digit instead of becoming 0.
function toShortDecimal(amount) {
    return `${Number(amount.toFixed(2)) || Number(amount.toPrecision(1))}`;
}

function formatKitchenAmount(amount, isDecimal) {
    return (!isDecimal && toKitchenFraction(amount)) || toShortDecimal(amount);
}

function isValidIngredientSyntax(ingredient) {
    /*
        The ingredientSyntaxRegExp checks whether the ingredient string starts with a fraction,
        or a whole part and fraction, or a decimal.
        It may optionally have a unit but must be proceeded by a single whitespace and further text.
    */
    const ingredientSyntaxRegExp =
        /^(?:(?:\d+(?:\s|(?=[\u00BC-\u00BE\u2150-\u215E])))?(?:\d+\/\d+|[\u00BC-\u00BE\u2150-\u215E])|\d+(?:\.\d+)?)(?!\s*\p{No})[a-zA-z]*\s.*$/u;

    /*
        The ingredientMultipleSeperatorsRegExp is used to check whether the string contains
        more than one separator (.,) after a number. This is used to exclude strings that
        contain more than one separator from being valid.
    */
    const ingredientMultipleSeparatorsRegExp = /^-?\d+(?:[.,]\d+){2,}.*/;

    /*
        startsWithDoubleHashRegExp checks if the ingredient string begins with "## " followed by any characters.
    */
    const startsWithDoubleHashRegExp = /^## .+$/;

    return (
        startsWithDoubleHashRegExp.test(ingredient) ||
        (ingredientSyntaxRegExp.test(ingredient) &&
            !ingredientMultipleSeparatorsRegExp.test(ingredient))
    );
}

function isIngredientsArrayValid(ingredients) {
    return ingredients.every(isValidIngredientSyntax);
}

/*
    The mode is either 'metric' (decimals, only exact sixteenths are written as
    fractions) or 'kitchen' (fractions found on US measuring cups and spoons).
*/
function recalculateIngredients(
    ingredients,
    currentYield,
    originalYield,
    mode = 'metric',
) {
    const isKitchenMode = mode === 'kitchen';

    // Nothing to scale, so keep the amounts as the author wrote them.
    if (isKitchenMode && currentYield === originalYield) {
        return ingredients;
    }

    return ingredients.map((ingredient) => {
        if (ingredient.startsWith('## ')) {
            return ingredient;
        }

        if (!Number.isInteger(originalYield) || originalYield < 1) {
            return ingredient;
        }

        const matches = ingredient.match(fractionRegExp);

        // Fraction
        if (matches && isValidIngredientSyntax(ingredient)) {
            const [
                ,
                fractionMatch,
                wholeNumberPartRaw,
                unicodeFractionRaw,
                numeratorRaw,
                denominatorRaw,
            ] = matches;
            const wholeNumberPart = wholeNumberPartRaw
                ? parseInt(wholeNumberPartRaw, 10)
                : 0;
            let numerator = 0;
            let denominator = 0;
            // Unicode fraction
            if (unicodeFractionRaw) {
                [numerator, denominator] = unicodeFractionRaw
                    .normalize('NFKD')
                    .split('\u2044')
                    .map((x) => parseInt(x, 10));
            } else {
                numerator = parseInt(numeratorRaw, 10);
                denominator = parseInt(denominatorRaw, 10);
            }

            const decimalAmount = wholeNumberPart + numerator / denominator;
            let newAmount = (decimalAmount / originalYield) * currentYield;

            if (isKitchenMode) {
                // Something like "1/0 cup" cannot be scaled.
                if (!Number.isFinite(newAmount)) {
                    return ingredient;
                }
                const isMetric = metricUnitRegExp.test(
                    ingredient.slice(fractionMatch.length),
                );
                return ingredient.replace(
                    fractionMatch,
                    formatKitchenAmount(newAmount, isMetric),
                );
            }

            const newWholeNumberPart = parseInt(newAmount, 10);
            let newNumerator = (newAmount - newWholeNumberPart) * 16;
            if (newNumerator === 0) {
                newAmount = `${newWholeNumberPart}`;
            } else if (Number.isInteger(newNumerator)) {
                const div = gcd(newNumerator, 16);
                newNumerator /= div;
                const newDenominator = 16 / div;
                const prefix = newWholeNumberPart
                    ? `${newWholeNumberPart} `
                    : '';
                newAmount = `${prefix}${newNumerator}/${newDenominator}`;
            } else {
                newAmount = newAmount.toFixed(2).replace(/[.]00$/, '');
            }

            const newIngredient = ingredient.replace(fractionMatch, newAmount);
            return newIngredient;
        }

        // Decimal
        if (isValidIngredientSyntax(ingredient)) {
            const possibleUnit = ingredient
                .split(' ')[0]
                .replace(/[^a-zA-Z]/g, '');
            const amount = parseFloat(
                ingredient.split(' ')[0].replace(',', '.'),
            );
            const unitAndIngredient = ingredient.split(' ').slice(1).join(' ');

            let newAmount = (amount / originalYield) * currentYield;
            if (isKitchenMode) {
                // "1.5 cups" stays decimal because the author chose decimals.
                const isDecimal =
                    ingredient.split(' ')[0].includes('.') ||
                    metricUnitRegExp.test(possibleUnit || unitAndIngredient);
                newAmount = formatKitchenAmount(newAmount, isDecimal);
            } else {
                newAmount = newAmount.toFixed(2).replace(/[.]00$/, '');
            }

            return `${newAmount}${possibleUnit} ${unitAndIngredient}`;
        }

        return ingredient;
    });
}

export default {
    isValidIngredientSyntax,
    isIngredientsArrayValid,
    recalculateIngredients,
};
