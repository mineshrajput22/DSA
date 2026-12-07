function firstUniqChar(s: string): number {
    const myMap = new Map<string, number>();

    for (const char of s) {
        myMap.set(char, (myMap.get(char) || 0) + 1);
    }

    for (let i = 0; i < s.length; i++) {
        if (myMap.get(s.charAt(i)) === 1) {
            return i;
        }
    }

    return -1;
}