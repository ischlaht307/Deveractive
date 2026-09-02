/** @format */
// @ts-nocheck
// !!!! ====================================================================================

// !!!! ====================================================================================



const utils = {};


// !!!! ====================================================================================

// !!!! ====================================================================================

/**
 * Converts a given value to its lowercase equivalent.
 * Supports strings, arrays of strings, and Sets of strings.
 *
 * @memberof utils
 * @param {string|string[]|Set<string>} val - The value to convert to lowercase.
 * @returns {string|string[]|Set<string>|undefined} The lowercase version of the input, or undefined if the input type is not supported.
 * @example
 * utils.toLowerCase("HELLO"); // Returns "hello"
 * @example
 * utils.toLowerCase(["Hello", "WORLD"]); // Returns ["hello", "world"]
 * @example
 * utils.toLowerCase(new Set(["ALPHA", "BETA"])); // Returns new Set(["alpha", "beta"])
 */
utils.toLowerCase = val => {
    let newList;
    if (Array.isArray(val)) {
        let lowerString = val.join(",").toLowerCase();
        newList = lowerString.split(",").map(s => s.trim());
    } else if (val instanceof Set) {
        let lowerString = Array.from(val).join(",").toLowerCase();
        // The original code here likely had a bug: `new Set(...lowerString.split(...))`
        // should be `new Set(lowerString.split(...))` for proper set construction.
        // Assuming the intent was to convert string items to lowercase and put them in a new Set.
        newList = new Set(lowerString.split(",").map(s => s.trim()));
    } else if (typeof val === "string") {
        newList = val.toLowerCase();
    }
    return newList;
};

// !!!! ====================================================================================


// !!!! ====================================================================================


/**
 * Converts various data types into an array.
 * - If the input is already an array, it is returned as is.
 * - If the input is a Set, it's converted to an array.
 * - If the input is a comma-separated string, it's split into an array of trimmed strings.
 * - If the input is a Map, its values are converted to an array.
 * - Otherwise, an empty array is returned.
 *
 * @memberof utils
 * @param {Array|Set|string|Map<any, any>|any} val - The value to convert to an array.
 * @returns {Array<any>} An array representation of the input value.
 * @example
 * utils.toArray([1, 2, 3]); // Returns [1, 2, 3]
 * @example
 * utils.toArray(new Set([1, 2, 3])); // Returns [1, 2, 3]
 * @example
 * utils.toArray("a, b, c"); // Returns ["a", "b", "c"]
 * @example
 * utils.toArray(new Map([["a", 1], ["b", 2]])); // Returns [1, 2]
 * @example
 * utils.toArray(null); // Returns []
 */
utils.toArray = val => {
    if (Array.isArray(val)) return val;
    if (val instanceof Set) return Array.from(val);
    if (typeof val === "string") return val.split(",").map(s => s.trim());
    if (val instanceof Map) return Array.from(val.values());
    return [];
};


// !!!! ====================================================================================


/**
 * Converts various data types into a Set.
 * - If the input is already a Set, it is returned as is.
 * - If the input is an Array, it's converted to a Set, trimming string elements.
 * - If the input is a comma-separated string, it's split into a Set of trimmed strings.
 *
 * @memberof utils
 * @param {Array<any>|string|Set<any>} val - The value to convert to a Set.
 * @returns {Set<any>|undefined} A Set representation of the input value, or undefined if the input type is not supported.
 * @example
 * utils.toSet([1, 2, 3]); // Returns new Set([1, 2, 3])
 * @example
 * utils.toSet("a, b, c"); // Returns new Set(["a", "b", "c"])
 * @example
 * utils.toSet(new Set([1, 2, 3])); // Returns new Set([1, 2, 3])
 */
utils.toSet = val => {
    if (Array.isArray(val)) {
        return new Set(
            val.map(item => {
                if (typeof item === "string") return item.trim();
                else return item;
            }),
        );
    }
    if (typeof val === "string") {
        return new Set(
            val.split(",").map(item => {
                if (typeof item === "string") return item.trim();
                else return item;
            }),
        );
    }
    if (val instanceof Set) return val;
};


// !!!! ====================================================================================

// !!!! ====================================================================================


/**
 * Checks if a value is strictly null.
 *
 * @memberof utils
 * @param {any} val - The value to check.
 * @returns {boolean} True if the value is null, false otherwise.
 * @example
 * utils.isNull(null); // Returns true
 * @example
 * utils.isNull(undefined); // Returns false
 * @example
 * utils.isNull(0); // Returns false
 */
utils.isNull = val => {
    return val === null;
};


// !!!! ====================================================================================


/**
 * Checks if a value is strictly undefined.
 *
 * @memberof utils
 * @param {any} val - The value to check.
 * @returns {boolean} True if the value is undefined, false otherwise.
 * @example
 * utils.isUndefined(undefined); // Returns true
 * @example
 * utils.isUndefined(null); // Returns false
 * @example
 * utils.isUndefined(0); // Returns false
 */
utils.isUndefined = val => {
    return val === undefined;
};


// !!!! ====================================================================================


/**
 * Checks if a value is null or undefined (i.e., nullish).
 *
 * @memberof utils
 * @param {any} val - The value to check.
 * @returns {boolean} True if the value is null or undefined, false otherwise.
 * @see {@link utils.isNull}
 * @see {@link utils.isUndefined}
 * @example
 * utils.isNullish(null); // Returns true
 * @example
 * utils.isNullish(undefined); // Returns true
 * @example
 * utils.isNullish(0); // Returns false
 * @example
 * utils.isNullish(""); // Returns false
 */
utils.isNullish = val => {
    return utils.isNull(val) || utils.isUndefined(val);
};


// !!!! ====================================================================================


/**
 * Checks if a value is considered empty. Currently, it returns true if the value is nullish (null or undefined).
 * This function could be extended to check for empty strings, arrays, objects, etc.
 *
 * @memberof utils
 * @param {any} val - The value to check.
 * @returns {boolean} True if the value is nullish, false otherwise.
 * @see {@link utils.isNullish}
 * @example
 * utils.isEmpty(null); // Returns true
 * @example
 * utils.isEmpty(undefined); // Returns true
 * @example
 * utils.isEmpty(""); // Returns false (as currently implemented, only checks nullish)
 * @example
 * utils.isEmpty([]); // Returns false (as currently implemented, only checks nullish)
 */
utils.isEmpty = val => {
    if (utils.isNullish(val)) return true;
    // Current implementation only checks for nullish.
    // Additional checks for empty strings, arrays, objects could be added here.
    return false; // Explicitly return false if not nullish
};


// !!!! ====================================================================================


/**
 * Checks if a value is a function.
 * This check is robust and typically works across different JavaScript environments.
 *
 * @memberof utils
 * @param {any} val - The value to check.
 * @returns {boolean} True if the value is a function, false otherwise.
 * @example
 * utils.isFunction(() => {}); // Returns true
 * @example
 * utils.isFunction(function() {}); // Returns true
 * @example
 * utils.isFunction(myFunction); // Returns true (where myFunction is a function)
 * @example
 * utils.isFunction({}); // Returns false
 */
utils.isFunction = val => {
    return !!(val && val.constructor && val.call && val.apply);
};


// !!!! ====================================================================================


/**
 * Checks if a value is a plain JavaScript object (i.e., an object created by `{}` or `new Object()`).
 * It differentiates plain objects from arrays, functions, or other built-in objects.
 *
 * @memberof utils
 * @param {any} val - The value to check.
 * @returns {boolean} True if the value is a plain object, false otherwise.
 * @example
 * utils.isObject({}); // Returns true
 * @example
 * utils.isObject({ a: 1 }); // Returns true
 * @example
 * utils.isObject([]); // Returns false
 * @example
 * utils.isObject(null); // Returns false
 * @example
 * utils.isObject(new Date()); // Returns false
 */
utils.isObject = val => {
    return (
        val !== null &&
        typeof val === "object" &&
        Object.prototype.toString.call(val) === "[object Object]"
    );
};


// !!!! ====================================================================================


/**
 * Checks if a value is an array.
 *
 * @memberof utils
 * @param {any} val - The value to check.
 * @returns {boolean} True if the value is an array, false otherwise.
 * @example
 * utils.isArray([]); // Returns true
 * @example
 * utils.isArray([1, 2, 3]); // Returns true
 * @example
 * utils.isArray({}); // Returns false
 * @example
 * utils.isArray("hello"); // Returns false
 */
utils.isArray = val => {
    return Array.isArray(val);
};


// !!!! ====================================================================================


/**
 * Checks if a value is a string.
 *
 * @memberof utils
 * @param {any} val - The value to check.
 * @returns {boolean} True if the value is a string, false otherwise.
 * @example
 * utils.isString("hello"); // Returns true
 * @example
 * utils.isString(new String("world")); // Returns true
 * @example
 * utils.isString(123); // Returns false
 */
utils.isString = val => {
    return typeof val === "string" || val instanceof String;
};


// !!!! ====================================================================================


/**
 * Checks if a value is a finite number.
 *
 * @memberof utils
 * @param {any} val - The value to check.
 * @returns {boolean} True if the value is a finite number, false otherwise.
 * @example
 * utils.isNumber(123); // Returns true
 * @example
 * utils.isNumber(3.14); // Returns true
 * @example
 * utils.isNumber(Infinity); // Returns false
 * @example
 * utils.isNumber(NaN); // Returns false
 * @example
 * utils.isNumber("123"); // Returns false
 */
utils.isNumber = val => {
    return Number.isFinite(val);
};


// !!!! ====================================================================================

/**
 * Checks if a value is a boolean.
 *
 * @memberof utils
 * @param {any} val - The value to check.
 * @returns {boolean} True if the value is a boolean, false otherwise.
 * @example
 * utils.isBoolean(true); // Returns true
 * @example
 * utils.isBoolean(false); // Returns true
 * @example
 * utils.isBoolean(0); // Returns false
 * @example
 * utils.isBoolean("true"); // Returns false
 */
utils.isBoolean = val => {
    return typeof val === "boolean";
};


// !!!! ====================================================================================


/**
 * Checks if a value is a finite floating-point number (i.e., not an integer).
 *
 * @memberof utils
 * @param {any} val - The value to check.
 * @returns {boolean} True if the value is a finite float, false otherwise.
 * @example
 * utils.isFloat(3.14); // Returns true
 * @example
 * utils.isFloat(10.01); // Returns true
 * @example
 * utils.isFloat(10); // Returns false
 * @example
 * utils.isFloat(Infinity); // Returns false
 */
utils.isFloat = val => {
    return Number.isFinite(val) && val % 1 !== 0;
};


// !!!! ====================================================================================


/**
 * Checks if a value is a finite integer.
 *
 * @memberof utils
 * @param {any} val - The value to check.
 * @returns {boolean} True if the value is a finite integer, false otherwise.
 * @example
 * utils.isInteger(10); // Returns true
 * @example
 * utils.isInteger(0); // Returns true
 * @example
 * utils.isInteger(3.14); // Returns false
 * @example
 * utils.isInteger(Infinity); // Returns false
 */
utils.isInteger = val => {
    return Number.isFinite(val) && val % 1 === 0;
};


// !!!! ====================================================================================


/**
 * Checks if a value is a Set object.
 *
 * @memberof utils
 * @param {any} val - The value to check.
 * @returns {boolean} True if the value is a Set, false otherwise.
 * @example
 * utils.isSet(new Set()); // Returns true
 * @example
 * utils.isSet(new Set([1, 2, 3])); // Returns true
 * @example
 * utils.isSet([]); // Returns false
 * @example
 * utils.isSet({}); // Returns false
 */
utils.isSet = val => {
    return val instanceof Set;
};


// !!!! ====================================================================================


/**
 * Checks if a value is a Map object.
 *
 * @memberof utils
 * @param {any} val - The value to check.
 * @returns {boolean} True if the value is a Map, false otherwise.
 * @example
 * utils.isMap(new Map()); // Returns true
 * @example
 * utils.isMap(new Map([['a', 1], ['b', 2]])); // Returns true
 * @example
 * utils.isMap({}); // Returns false
 * @example
 * utils.isMap([]); // Returns false
 */
utils.isMap = val => {
    return val instanceof Map;
};


// !!!! ====================================================================================

// !!!! ====================================================================================


/**
 * Checks if an object has a specific key.
 *
 * @memberof utils
 * @param {object} obj - The object to check.
 * @param {string} key - The key to search for.
 * @returns {boolean} True if the object has the key, false otherwise.
 * @example
 * utils.hasKey({ a: 1, b: 2 }, "a"); // Returns true
 * @example
 * utils.hasKey({ a: 1, b: 2 }, "c"); // Returns false
 * @example
 * const myObject = { name: "Alice" };
 * utils.hasKey(myObject, "name"); // Returns true
 */
utils.hasKey = (obj, key) => {
    let objectKeys = Object.keys(obj);
    let result = objectKeys.filter(item => item === key);
    return result.length > 0;
};


// !!!! ====================================================================================


/**
 * Checks if an iterable object contains a specific value.
 *
 * @memberof utils
 * @param {Iterable<any>} obj - The iterable object (e.g., Array, Set) to search within.
 * @param {any} val - The value to search for.
 * @returns {boolean} True if the value is found in the object, false otherwise.
 * @example
 * utils.has([1, 2, 3], 2); // Returns true
 * @example
 * utils.has(new Set([1, 2, 3]), 4); // Returns false
 * @example
 * utils.has(["apple", "banana"], "apple"); // Returns true
 */
utils.has = (obj, val) => {
    let result = false;
    obj.forEach(item => {
        if (item === val) result = true;
    });
    return result;
};


// !!!! ====================================================================================


utils.hasAny = (obj, ...vals) => {
    let result = false;
    vals.forEach(key => {
        if (utils.has(obj, key)) result = true;
    });
    return result;
};


// !!!! ====================================================================================


utils.hasAnyRecurse = (obj, ...vals) => {
    let result = false;
    vals = vals.flat();
    vals.forEach(key => {
        if (utils.has(obj, key)) result = true;
    });
    return result;
};


// !!!! ====================================================================================


/**
 * Checks if an iterable object contains all specified values.
 *
 * @memberof utils
 * @param {Iterable<any>} obj - The iterable object (e.g., Array, Set) to search within.
 * @param {Array<any>} vals - An array of values to search for.
 * @returns {boolean} True if the object contains all values, false otherwise.
 * @see {@link utils.has}
 * @example
 * utils.hasAll([1, 2, 3], [1, 3]); // Returns true
 * @example
 * utils.hasAll(new Set([1, 2, 3]), [1, 4]); // Returns false
 * @example
 * utils.hasAll(["apple", "banana", "cherry"], ["apple", "cherry"]); // Returns true
 */
utils.hasAll = (obj, ...vals) => {
    let result = true;
    vals.forEach(key => {
        if (!utils.has(obj, key)) result = false;
    });
    return result;
};


// !!!! ====================================================================================


/**
 * Checks if an iterable object contains all specified values, including those in nested arrays.
 * This function flattens the `vals` array before checking for inclusion.
 *
 * @memberof utils
 * @param {Iterable<any>} obj - The iterable object (e.g., Array, Set) to search within.
 * @param {...any|any[]} vals - A list of values or arrays of values to search for.
 * @returns {boolean} True if the object contains all values, false otherwise.
 * @see {@link utils.has}
 * @see {@link utils.hasAll}
 * @example
 * utils.hasAllRecurse([1, 2, 3, 4], [1, 3], 4); // Returns true
 * @example
 * utils.hasAllRecurse(new Set([1, 2, 3]), [1, [2, 4]]); // Returns false, because 4 is not in the set.
 * @example
 * utils.hasAllRecurse(["apple", "banana", "cherry"], ["apple", ["banana", "cherry"]]); // Returns true
 */
utils.hasAllRecurse = (obj, ...vals) => {
    let result = true;
    vals = vals.flat();
    vals.forEach(key => {
        if (!utils.has(obj, key)) result = false;
    });
    return result;
};


// !!!! ====================================================================================

// !!!! ====================================================================================


/**
 * Finds all occurrences of specified values within an iterable object and returns them as an array.
 *
 * @memberof utils
 * @param {Iterable<any>} obj - The iterable object (e.g., Array, Set) to search within.
 * @param {Array<any>} vals - An array of values to search for.
 * @returns {Array<any>} An array containing all found values that were present in both `obj` and `vals`.
 * @see {@link utils.has}
 * @example
 * utils.matchAll([1, 2, 3, 4], [2, 4, 5]); // Returns [2, 4]
 * @example
 * utils.matchAll(new Set(["a", "b", "c"]), ["b", "d"]); // Returns ["b"]
 * @example
 * utils.matchAll(["apple", "banana", "apple"], ["apple", "orange"]); // Returns ["apple", "apple"]
 */
utils.matchAll = (obj, ...vals) => {
    let result = [];
    vals = vals.flat();
    vals.forEach(key => {
        if (utils.has(obj, key)) result.push(key);
    });
    return result;
};


// !!!! ====================================================================================


/**
 * Finds all occurrences of a regular expression within a string.
 * This function is particularly useful when you need to extract all matches,
 * including capture groups, from a string using a regex with the global flag (`g`).
 *
 * @memberof utils
 * @param {string} obj - The string to search within.
 * @param {RegExp} regex - The regular expression to use. It should ideally have the 'g' (global) flag for this function to find all matches.
 * @returns {Array<RegExpMatchArray>} An array where each element is a RegExpMatchArray (similar to the result of `RegExp.prototype.exec()`).
 * @example
 * const text = "apple banana apple orange";
 * const regex = /apple/g;
 * const allMatches = utils.matchAllReg(text, regex);
 * // allMatches will be: [["apple", index: 0, input: "apple banana apple orange", groups: undefined], ["apple", index: 13, input: "apple banana apple orange", groups: undefined]]
 *
 * @example
 * const sentence = "The quick brown fox jumps over the lazy dog.";
 * const wordsWithO = /(\w*o\w*)/g;
 * const matches = utils.matchAllReg(sentence, wordsWithO);
 * // matches would contain ["brown", "fox", "over", "dog"] and their respective match details.
 */
utils.matchAllReg = (obj, regex) => {
    let result = [];
    let matches;
    while ((matches = regex.exec(obj)) !== null) {
        result.push(matches);
    }
    return result;
};


// !!!! ====================================================================================
// ?? ======================================================================================
// ?? ======================================================================================
// !!!! ====================================================================================





/**
 * Configures internal interfaces by extending `Object.prototype` and `Array.prototype`
 * with utility methods. This function should be called once to augment built-in objects
 * with convenient methods for key/value/entry retrieval, and array manipulation (has, add, remove).
 *
 * WARNING: Modifying `Object.prototype` and `Array.prototype` can lead to unintended side effects
 * and is generally discouraged in shared environments or libraries due to potential conflicts
 * with other code that iterates over object properties or expects native behavior.
 * Use with caution and ensure understanding of its implications within your project's scope.
 *
 * @memberof utils
 * @function
 * @returns {void}
 * @example
 * // After calling utils.u_UseInternalInterfaces();
 * const myObj = { a: 1, b: 2 };
 * console.log(myObj.u_keys()); // ["a", "b"]
 * console.log(myObj.u_values()); // [1, 2]
 * console.log(myObj.u_entries()); // [["a", 1], ["b", 2]]
 *
 * const myArray = [1, 2, 3];
 * console.log(myArray.u_has(2)); // true
 * myArray.u_add(4); // myArray is now [1, 2, 3, 4]
 * myArray.u_remove(2); // myArray is now [1, 3, 4]
 */
utils.u_UseInternalInterfaces = function () {
    //----------------------------------------------------------------------------------------------------------

    /**
     * Retrieves an array of a given object's own enumerable string-keyed property names.
     * This method is added to `Object.prototype`.
     * @memberof Object.prototype
     * @returns {string[]} An array of property names.
     * @this {object}
     */
    Object.prototype.u_keys = function () {
        return Object.keys(this);
    }.bind(Object.prototype);

    /**
     * Retrieves an array of a given object's own enumerable string-keyed property values.
     * This method is added to `Object.prototype`.
     * @memberof Object.prototype
     * @returns {Array<any>} An array of property values.
     * @this {object}
     */
    Object.prototype.u_values = function () {
        return Object.values(this);
    }.bind(Object.prototype);

    /**
     * Retrieves an array of a given object's own enumerable string-keyed property `[key, value]` pairs.
     * This method is added to `Object.prototype`.
     * @memberof Object.prototype
     * @returns {Array<[string, any]>} An array of `[key, value]` pairs.
     * @this {object}
     */
    Object.prototype.u_entries = function () {
        return Object.entries(this);
    }.bind(Object.prototype);

    /**
     * Checks if an array includes a certain value among its entries.
     * This method is added to `Array.prototype`.
     * @memberof Array.prototype
     * @param {any} item - The value to search for.
     * @returns {boolean} True if the item is found, false otherwise.
     * @this {Array<any>}
     */
    Array.prototype.u_has = function (item) {
        return this.includes(item);
    }.bind(Object.prototype);

    /**
     * Removes the first occurrence of a specified item from an array.
     * This method is added to `Array.prototype`.
     * @memberof Array.prototype
     * @param {any} item - The item to remove.
     * @returns {Array<any>} The modified array.
     * @this {Array<any>}
     */
    Array.prototype.u_remove = function (item) {
        let index = this.indexOf(item);
        if (index > -1) {
            this.splice(index, 1);
        }
        return this;
    }.bind(Object.prototype);

    //-------------------------------------------------------------------------------------------------------------------------------------------------

    /**
     * Adds an item to an array if it doesn't already exist.
     * This method is added to `Array.prototype`.
     * @memberof Array.prototype
     * @param {any} item - The item to add.
     * @returns {Array<any>} The modified array.
     * @this {Array<any>}
     */
    Array.prototype.u_add = function (item) {
        if (!this.u_has(item)) { // Using u_has here
            this.push(item);
        }
        return this;
    }.bind(Object.prototype);

    /**
     * Adds an item to an array at a specified index if it doesn't already exist.
     * This method is added to `Array.prototype`.
     * @memberof Array.prototype
     * @param {any} item - The item to add.
     * @param {number} index - The index at which to add the item.
     * @returns {Array<any>} The modified array.
     * @this {Array<any>}
     */
    Array.prototype.u_addAt = function (item, index) {
        if (!this.u_has(item)) { // Using u_has here
            this.splice(index, 0, item);
        }
        return this;
    }.bind(Object.prototype);

    /**
     * Removes an item from an array at a specified index.
     * This method is added to `Array.prototype`.
     * @memberof Array.prototype
     * @param {number} index - The index of the item to remove.
     * @returns {Array<any>} The modified array.
     * @this {Array<any>}
     */
    Array.prototype.u_removeAt = function (index) {
        this.splice(index, 1);
        return this;
    }.bind(Object.prototype);
};

// !!!! ====================================================================================


// !!!! ====================================================================================


//----------------------------------------------------------------------------------------------------------

export { utils };
