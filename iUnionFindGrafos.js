//KRUSKAL + DETECÇÃO DE CICLO
//Algoritmo de Kruskal
//Passos: Ordena arestas por peso para cada aresta:
//Se os vértices estão em conjuntos diferentes → une
//Caso contrário → formaria ciclo

//Implementação

function kruskal(vertices, edges) {
    const uf = new UnionFind(vertices);
    let mst = [];

    edges.sort((a, b) => a.weight - b.weight);

    for (let edge of edges) {
        let { u, v, weight } = edge;

        if (uf.find(u) !== uf.find(v)) {
            uf.union(u, v);
            mst.push(edge);
        }
    }

    return mst;
}

function temCiclo(vertices, edges) {
    const uf = new UnionFind(vertices);

    for (let edge of edges) {
        let { u, v } = edge;

        if (uf.find(u) === uf.find(v)) {
            return true; // ciclo detectado
        }

        uf.union(u, v);
    }

    return false;
}