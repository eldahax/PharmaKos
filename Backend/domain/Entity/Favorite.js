class Favorite {
    constructor({
        user_id,
        medicine_id
    }) {
        this.user_id = user_id;
        this.medicine_id = medicine_id;
    }

    getFavoriteData() {
        return {
            user_id: this.user_id,
            medicine_id: this.medicine_id
        };
    }
}

module.exports = Favorite;
