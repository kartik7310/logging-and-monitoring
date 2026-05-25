function delay(ms) {
    const start = Date.now();
    let count = 0;
    while (Date.now() - start < ms) {
        Math.sqrt(Math.random() * 1000) * Math.sin(count);
        count++;
    }
    return count;
}

export default delay