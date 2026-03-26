//Question 16.Write a function lruCache(capacity) that implements a Least Recently Used (LRU) cache with a given capacity.

class LRUCache {
    constructor(capacity) {
        this.capacity = capacity;
        this.cache = new Map();
    }

    get(key) {
        if (!this.cache.has(key)) return -1;

        // Get the value
        const value = this.cache.get(key);

        this.cache.delete(key);
        this.cache.set(key, value);

        return value;
    }

    put(key, value) {
        
        if (this.cache.has(key)) {
            this.cache.delete(key);
        }

        this.cache.set(key, value);

        if (this.cache.size > this.capacity) {
            const firstKey = this.cache.keys().next().value;
            this.cache.delete(firstKey);
        }
    }

    printCache() {
        console.log("Cache state:", [...this.cache.entries()]);
    }
}


const lru = new LRUCache(3); 

lru.put(1, "A"); 
lru.put(2, "B"); 
lru.put(3, "C"); 
lru.printCache();

lru.get(1);     
lru.printCache(); 

lru.put(4, "D"); 
lru.printCache(); 

console.log("Get key 2:", lru.get(2)); 
console.log("Get key 3:", lru.get(3));
lru.printCache(); 