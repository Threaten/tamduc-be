// TypeScript validators mirroring the .mjs versions
export type ValidateReturn = true | string;
export type ValidateFn = (val: unknown) => ValidateReturn;

export const validateRequired: ValidateFn = (val) => {
	if (val === undefined || val === null) return 'Field is required';
	if (typeof val === 'string' && val.trim() === '') return 'Field is required';
	if (Array.isArray(val) && val.length === 0) return 'At least one item is required';
	return true;
};

export const validateEmail: ValidateFn = (val) => {
	if (!val) return true;
	const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	return re.test(String(val)) || 'Invalid email format';
};

export const validateVNPhone: ValidateFn = (val) => {
	if (!val) return true;
	const re = /^(\+?84|0)\d{9,10}$/;
	return re.test(String(val)) || 'Invalid Vietnam phone number';
};

export const validateHHMM: ValidateFn = (val) => {
	if (!val) return true;
	const re = /^(?:[01]\d|2[0-3]):[0-5]\d$/;
	return re.test(String(val)) || 'Time must be HH:MM 00–23h';
};

export const validateFutureDate: ValidateFn = (val) => {
	if (!val) return true;
	const input = val as string | number | Date;
	const d = new Date(input);
	if (Number.isNaN(d.getTime())) return 'Invalid date';
	return d.getTime() >= Date.now() || 'Date must be in the future';
};
