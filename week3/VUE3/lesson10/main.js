const app = Vue.createApp({
    data() {
        return {
            cart: [],
            premium: true
        }
    },
    //task
    methods: {
        updateCart(id) {
            this.cart.push(id)
        }, 
        //challenge
        removeCart(id) {
            const index = this.cart.indexOf(id)
            if (index >=0){
                this.cart.splice(index,1)
            }
        }
    }
})
