const MAX_LEN = 5;
const generateId = function generate() {
    let ans = "";
    const subset = "1234567890qwertyuiopasdfghjklzxvcbnm";
    for (let i = 0; i < MAX_LEN; i++) {
        ans += (subset[Math.floor(Math.random() * subset.length)]);
    }
    return ans;
};
export { generateId };
//# sourceMappingURL=genRandomId.js.map