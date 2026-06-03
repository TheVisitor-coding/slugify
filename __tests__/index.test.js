const slugify = require('../index.js');

describe('Test library', () => {
    it('should slugify text', () => {
        const input = "Hello World! This is a test.";
        const expected = "hello-world-this-is-a-test";
        expect(slugify(input)).toBe(expected);
    })

    it('should handle accents', () => {
        const input = "Café au lait";
        const expected = "cafe-au-lait";
        expect(slugify(input)).toBe(expected);
    })

    it('should handle multiple spaces and special characters', () => {
        const input = "  Hello   World! @#$%^&*()  ";
        const expected = "hello-world";
        expect(slugify(input)).toBe(expected);
    })

    it('should handle empty string', () => {
        const input = "";
        const expected = "";
        expect(slugify(input)).toBe(expected);
    })

    it('should handle string with only special characters', () => {
        const input = "@#$%^&*()";
        const expected = "";
        expect(slugify(input)).toBe(expected);
    })

    it('should handle string with leading and trailing hyphens', () => {
        const input = "  -Hello World-  ";
        const expected = "hello-world";
        expect(slugify(input)).toBe(expected);
    })
})