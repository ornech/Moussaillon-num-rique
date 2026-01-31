/**
 * MATH-TOOLS.JS 
 * Bibliothèque de rendu pour outils pédagogiques.
 * Syntaxe : [nom_outil: param1, param2, ...]
 */

const MathTools = {

    /**
     * 1. TABLES DE MULTIPLICATION
     * [table: 7] ou [table: 7, 10] (table de 7 jusqu'à 10)
     */
    renderTable: (n, limite = 10) => {
        let html = `<div class="math-table-container">`;
        html += `<h4>Table de ${n}</h4><ul>`;
        for (let i = 1; i <= limite; i++) {
            html += `<li>${i} x <b>${n}</b> = ${i * n}</li>`;
        }
        return html + `</ul></div>`;
    },

    /**
     * 2. NUMÉRATION (Tableau de position)
     * [num: m,c,d,u] (affiche colonnes milliers, centaines, dizaines, unités)
     */
    renderNumeration: (...colonnes) => {
        const labels = { m: 'Milliers', c: 'Centaines', d: 'Dizaines', u: 'Unités' };
        let html = `<table class="math-num-table"><tr>`;
        colonnes.forEach(col => html += `<th>${labels[col] || col}</th>`);
        html += `</tr><tr>`;
        colonnes.forEach(() => html += `<td></td>`); // Laisse vide pour l'observation ou l'exercice
        return html + `</tr></table>`;
    },

    /**
     * 3. OPÉRATIONS POSÉES (Addition, Soustraction, Multiplication)
     * [operation: 125 + 48]
     */
    renderOperation: (expr) => {
        const parts = expr.split(/([+\-*])/); // Sépare nombre, opérateur, nombre
        if (parts.length < 3) return expr;
        const [n1, op, n2] = parts.map(p => p.trim());
        return `
            <div class="math-op-posee">
                <div class="op-line">${n1}</div>
                <div class="op-line">${op} ${n2}</div>
                <div class="op-result-line"></div>
            </div>`;
    },

    /**
     * 4. ÉQUATIONS (Formatage simple)
     * [equa: 2x + 5 = 15]
     */
    renderEquation: (text) => {
        // Utilise une mise en forme centrée et stylisée
        return `<div class="math-equation"><code>${text}</code></div>`;
    },

    /**
     * MOTEUR DE SCANNER (Le chef d'orchestre)
     * Cherche les balises [outil: ...] et les remplace par le HTML
     */
    parse: (html) => {
        return html.replace(/\[(\w+):\s*([^\]]+)\]/g, (match, tool, params) => {
            const p = params.split(',').map(s => s.trim());
            
            switch (tool) {
                case 'table':     return MathTools.renderTable(p[0], p[1]);
                case 'num':       return MathTools.renderNumeration(...p);
                case 'operation': return MathTools.renderOperation(p[0]);
                case 'equa':      return MathTools.renderEquation(p[0]);
                default:          return match; // Retourne le texte tel quel si outil inconnu
            }
        });
    }
};
