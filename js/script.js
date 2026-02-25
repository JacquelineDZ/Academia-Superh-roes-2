const inst = Vue.createApp({
    data() {
        return {
            habilidades: [
                { id: 1, nombre: "Vuelo", imagen: "images/volar.jpg", icono: "🪽" },
                { id: 2, nombre: "Fuerza", imagen: "images/fuerza.jpg", icono: "💪" },
                { id: 3, nombre: "Teletransportación", imagen: "images/teletransportacion.jpg", icono: "🧙🏼‍♂️" },
                { id: 4, nombre: "Invisibilidad", imagen: "images/invisibilidad.jpg", icono: "🕶️" }
            ],
            poderesActivos: [],
            nuevoPoder: {
                nombre: "",
                icono: ""
            }
        }
    },

    computed: {
        totalPoderes() {
            return this.habilidades.length;
        },

        poderesPendientes() {
            return this.totalPoderes - this.poderesActivos.length;
        },

        poderValido() {
            return this.nuevoPoder.nombre.length > 0 && 
                   this.nuevoPoder.icono.length > 0 ;
        }
    },

    methods: {
        activarPoder(nombre) {
            if (!this.poderesActivos.includes(nombre)) {
                this.poderesActivos.push(nombre);
            }
            alert("¡Poder de " + nombre + " activado!");
        },

        agregarPoder() {
            if (!this.poderValido) return;
            
            const nuevoId = this.habilidades.length;
            
            this.habilidades.push({
                id: nuevoId,
                nombre: this.nuevoPoder.nombre,
                icono: this.nuevoPoder.icono,
            });
            
            alert("¡Nuevo poder agregado!");
        }
    }

}).mount("#app-heroes");