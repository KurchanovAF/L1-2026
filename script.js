/**
 * L1-2026 - Основной модуль JavaScript
 * Демонстрационный репозиторий для тестирования
 */

export const projectInfo = {
    name: "L1-2026",
    version: "1.0.0",
    description: "Демонстрационный проект для тестирования workflows",
    author: "KurchanovAF",
    repository: "https://github.com/KurchanovAF/L1-2026"
};

export class Module {
    constructor(name) {
        this.name = name;
        this.status = "active";
    }

    log(message) {
        const timestamp = new Date().toISOString();
        console.log(`[${timestamp}] ${this.name}: ${message}`);
        return message;
    }

    toggleStatus() {
        this.status = this.status === "active" ? "inactive" : "active";
        return this.status;
    }
}

export function calculateStatistics(data) {
    if (!Array.isArray(data) || data.length === 0) {
        return { average: 0, sum: 0, count: 0 };
    }

    const sum = data.reduce((acc, val) => acc + val, 0);
    const average = sum / data.length;
    
    return {
        average: parseFloat(average.toFixed(2)),
        sum,
        count: data.length,
        min: Math.min(...data),
        max: Math.max(...data)
    };
}

// Утилиты
export const utils = {
    generateId: () => 'id_' + Math.random().toString(36).substr(2, 9),
    formatDate: (date = new Date()) => date.toLocaleDateString('ru-RU'),
    debounce: (func, delay) => {
        let timeout;
        return (...args) => {
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(this, args), delay);
        };
    }
};

// Пример использования
if (typeof window !== 'undefined') {
    window.L1_2026 = { projectInfo, Module, calculateStatistics, utils };
    console.log("✅ Модуль L1-2026 загружен. Версия:", projectInfo.version);
}