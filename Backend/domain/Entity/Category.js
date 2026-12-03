class Category {
    constructor({
        id,
        name,
        description
    }) {
        this.id = id;
        this.name = name;
        this.description = description;
    }

    getCategoryData() {
        return {
            id: this.id,
            name: this.name,
            description: this.description
        };
    }
}

module.exports = Category;