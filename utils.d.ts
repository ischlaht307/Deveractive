/** @type {Utils} */
export const utils: Utils;

export interface Utils {
	/**
	 * Converts a given value to its lowercase equivalent.
	 * Supports strings, arrays of strings, and Sets of strings.
	 *
	 * @param val - The value to convert to lowercase.
	 * @returns The lowercase version of the input, or undefined if the input type is not supported.
	 * @example
	 * utils.toLowerCase("HELLO"); // "hello"
	 * utils.toLowerCase(["A", "B"]); // ["a", "b"]
	 * utilsLowerCase(new Set(["A", "B"])); // Set {"a","b"}
	 */
	toLowerCase(val: string | string[] | Set<string>): string | string[] | Set<string> | undefined;

	/**
	 * Converts various data types into an array.
	 *
	 * @param val - The value to convert to an array.
	 * @returns An array representation of the input value.
	 * @example
	 * utils.toArray([1, 2, 3]); // [1, 2, 3]
	 * utils.toArray(new Set([1, 2, 3])); // [1, 2, 3]
	 * utils.toArray("a, b, c"); // ["a", "b", "c"]
	 * utils.toArray(new Map([["a", 1], ["b", 2]])); // [1, 2]
	 * utils.toArray(null); // []
	 */
	toArray<T>(val: T[]): T[];
	toArray<T>(val: Set<T>): T[];
	toArray(val: string): string[];
	toArray<K, V>(val: Map<K, V>): V[];
	toArray(val: any): any[];

	/**
	 * Converts various data types into a Set.
	 *
	 * @param val - The value to convert to a Set.
	 * @returns A Set representation of the input value, or undefined if the input type is not supported.
	 * @example
	 * utils.toSet([1, 2, 3]); // Set {1, 2, 3}
	 * utils.toSet("a, b, c"); // Set {"a", "b", "c"}
	 * utils.toSet(new Set([1, 2, 3])); // Set {1, 2, 3}
	 */
	toSet<T>(val: T[]): Set<T>;
	toSet(val: string): Set<string>;
	toSet<T>(val: Set<T>): Set<T>;
	toSet<T>(val: T[] | string | Set<T>): Set<any> | undefined;

	/** Checks if a value is strictly null. */
	isNull(val: any): val is null;

	/** Checks if a value is strictly undefined. */
	isUndefined(val: any): val is undefined;

	/** Checks if a value is null or undefined. */
	isNullish(val: any): val is null | undefined;

	/**
	 * Checks if a value is considered empty.
	 *
	 * Current implementation returns true only for nullish values.
	 */
	isEmpty(val: any): boolean;

	/** Checks if a value is a function. */
	isFunction(val: any): val is Function;

	/** Checks if a value is a plain JavaScript object. */
	isObject(val: any): val is object;

	/** Checks if a value is an array. */
	isArray(val: any): val is any[];

	/** Checks if a value is a string. */
	isString(val: any): val is string;

	/** Checks if a value is a finite number. */
	isNumber(val: any): val is number;

	/** Checks if a value is a boolean. */
	isBoolean(val: any): val is boolean;

	/** Checks if a value is a finite floating-point number. */
	isFloat(val: any): val is number;

	/** Checks if a value is a finite integer. */
	isInteger(val: any): val is number;

	/** Checks if a value is a Set object. */
	isSet<T = any>(val: any): val is Set<T>;

	/** Checks if a value is a Map object. */
	isMap<K = any, V = any>(val: any): val is Map<K, V>;

	/** Checks if an object has a specific key. */
	hasKey(obj: object, key: string): boolean;

	/** Checks if an iterable object contains a specific value. */
	has<T>(obj: Iterable<T>, val: T): boolean;

	/** Checks if an iterable object contains any of the given values. */
	hasAny<T>(obj: Iterable<T>, ...vals: (T | T[])[]): boolean;

	/** Checks if an iterable object contains any of the given values, including nested arrays. */
	hasAnyRecurse<T>(obj: Iterable<T>, ...vals: (T | T[])[]): boolean;

	/** Checks if an iterable object contains all of the given values. */
	hasAll<T>(obj: Iterable<T>, ...vals: (T | T[])[]): boolean;

	/** Checks if an iterable object contains all of the given values, including nested arrays. */
	hasAllRecurse<T>(obj: Iterable<T>, ...vals: (T | T[])[]): boolean;

	/** Finds all occurrences of the given values within an iterable object. */
	matchAll<T>(obj: Iterable<T>, vals: T[]): T[];

	/** Finds all occurrences of a regular expression within a string. */
	matchAllReg(obj: string, regex: RegExp): RegExpMatchArray[];

	/**
	 * Configures internal interfaces by extending `Object.prototype` and `Array.prototype`
	 * with utility methods.
	 *
	 * WARNING: Modifying built-in prototypes can lead to unintended side effects.
	 */
	u_UseInternalInterfaces(): void;
}

/** Augments the built-in Array interface with custom utility methods. */
interface Array<T> {
	/** Checks if the array includes a certain value. */
	u_has(item: T): boolean;

	/** Removes the first occurrence of a specified item from the array. */
	u_remove(item: T): T[];

	/** Adds an item to the array if it doesn't already exist. */
	u_add(item: T): T[];

	/** Adds an item to the array at a specified index if it doesn't already exist. */
	u_addAt(item: T, index: number): T[];

	/** Removes an item from the array at a specified index. */
	u_removeAt(index: number): T[];
}

/** Augments the built-in Object interface with custom utility methods. */
interface Object {
	/** Retrieves an array of the object's own enumerable string-keyed property names. */
	u_keys(): string[];

	/** Retrieves an array of the object's own enumerable string-keyed property values. */
	u_values(): any[];

	/** Retrieves an array of the object's own enumerable string-keyed property `[key, value]` pairs. */
	u_entries(): [string, any][];
}
