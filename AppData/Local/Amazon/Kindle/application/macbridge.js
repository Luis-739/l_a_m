class Bridge {
    constructor() {
        this.callbacks = {};
    }

    async postMessage(action, body) {
        const self = this;
        return new Promise(function (resolve, reject) {
            const uuid = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
                var r = Math.random() * 16 | 0,
                    v = c == 'x' ? r : r & 0x3 | 0x8;
                return v.toString(16);
            });
            self.callbacks[uuid] = {
                resolve,
                reject
            };
            const message = {
                'id': uuid,
                'action': action,
                'body': body
            };
            window.mazama.postMessage(JSON.stringify(message));
        });
    }

    onResponse(response) {
        if (response.id && this.callbacks[response.id] !== null) {
            const callback = this.callbacks[response.id];

            if (response.success && response.body) {
                callback.resolve(response.body);
            } else {
                callback.reject(response.body);
            }

            delete this.callbacks[response.id];
        }
    }
}

window.bridge = new Bridge();