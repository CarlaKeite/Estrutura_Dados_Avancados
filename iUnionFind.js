//Implementação
class UnionFind {
    constructor(n) {
        this.parent = [];
        this.rank = [];

        for (let i = 0; i < n; i++) {
            this.parent[i] = i;   // cada elemento é seu próprio pai
            this.rank[i] = 0;     // altura inicial
        }
    }

    find(x) {
        if (this.parent[x] !== x) {
            this.parent[x] = this.find(this.parent[x]); // Path Compression
        }
        return this.parent[x];
    }

    union(x, y) {
        let rootX = this.find(x);
        let rootY = this.find(y);

        if (rootX === rootY) return;

        if (this.rank[rootX] < this.rank[rootY]) {
            this.parent[rootX] = rootY;
        } else if (this.rank[rootX] > this.rank[rootY]) {
            this.parent[rootY] = rootX;
        } else {
            this.parent[rootY] = rootX;
            this.rank[rootX]++;
        }
    }
}