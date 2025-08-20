document.addEventListener('DOMContentLoaded', () => {

    const pageStart = document.querySelector('#pageStart');
    const pageEnd = document.querySelector('#pageEnd');
    const incAumentar = document.querySelectorAll('.incAumentar');
    const incDiminuir = document.querySelectorAll('.incDiminuir');
    const incrementadores = [...incAumentar, ...incDiminuir];

    /*----------------------CONTADOR------------------------ */
    let intervaloTimer = 0, intervaloAutoIncremento = 0, tempoFinal = 0;
    let contador = function contador() {
        let spanTimer = document.querySelector('#timer');

        let tempoInicial = new Date().getTime();

        intervaloTimer = setInterval(() => {
            let tempoAtual = new Date().getTime();
            tempoFinal = ((tempoAtual - tempoInicial) / 1000).toFixed(2);
            spanTimer.textContent = tempoFinal + "s";
        }, 100)
    }

    const pararContador = () => {
        clearInterval(intervaloTimer);
        clearInterval(intervaloAutoIncremento);
        tempoFinal = 0;
    }
    /*---------------------------------------------------------- */


    incrementadores.forEach(item => {

        item.addEventListener('mousedown', (e) => {
            e.preventDefault();
            item.style.backgroundColor = 'rgba(0, 0, 0, 0.3)';
        })
        const tirarCor = () => {
            item.style.removeProperty('background-color');
        }

        item.addEventListener('mouseup', () => {
            pararContador()
            tirarCor();
        })
        item.addEventListener('mouseleave', () => {
            pararContador();
            tirarCor();
        })

    })

    /*----------------------INCREMENTADOR------------------------ */

    function aumentarIncremento(item) {
        let input = item.parentNode.parentNode.querySelector('input');
        contador()
        input.stepUp();

        intervaloAutoIncremento = setInterval(() => {
            if (tempoFinal >= 0.4) input.stepUp()
        }, 120)
    }

    function diminuirIncremento(item) {
        let input = item.parentNode.parentNode.querySelector('input');

        if (Number(pageEnd.value) <= Number(pageStart.value) && input.id === 'pageEnd') {
            item.preventDefault()
            return
        }
        contador()
        input.stepDown();

        intervaloAutoIncremento = setInterval(() => {
            if (Number(pageEnd.value) <= Number(pageStart.value) && input.id === 'pageEnd') {
                return
            } else {
                if (tempoFinal >= 0.4) input.stepDown()
            }
        }, 120)
    }

    function autoIncrementoRodinhaMouse(element, index) {
        element.addEventListener('wheel', (e) => {
            if (e.deltaY > 0) {
                diminuirIncremento(incDiminuir[index])
            } else if (e.deltaY < 0) {
                aumentarIncremento(incAumentar[index])
            }
            pararContador()
        })
    }

    incAumentar.forEach(item => {
        item.addEventListener('mousedown', () => aumentarIncremento(item))
    })
    incDiminuir.forEach(item => {
        item.addEventListener('mousedown', (e) => {
            diminuirIncremento(item)
        })
    })

    autoIncrementoRodinhaMouse(pageStart, 0)
    autoIncrementoRodinhaMouse(pageEnd, 1)

})
/*---------------------------------------------------------- */