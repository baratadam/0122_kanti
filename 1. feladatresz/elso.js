function countBoards(table) {
    const A = table[0][0];
    const B = table[0][2];
    const C = table[2][0];
    const D = table[2][2];
    if (
        table[0][1] !== A + B ||
        table[1][0] !== A + C ||
        table[1][2] !== B + D ||
        table[2][1] !== C + D ||
        table[1][1] !== A + B + C + D
    ) {
        return [-1];
    }

    return [A, B, C, D];
}
