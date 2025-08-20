const chkSelectAll = document.querySelector('.chkSelectAll')
let arrayInputpaginas = document.getElementsByClassName('inputPagina')

function selectAllCheckbox(valor) {
    for (const object of arrayInputpaginas) {
        object.checked = valor
    }
    if (valor === false) {
        contadorInputTrue = []
    } else {
        contadorInputTrue = []
        for (let i = 0; i < arrayInputpaginas.length; i++) {
            contadorInputTrue.push(i + 1)
            console.log(contadorInputTrue)
        }
    }
}

let contadorInputTrue = []

chkSelectAll.addEventListener('click', (e) => {
    if (e.target.checked === true) {
        selectAllCheckbox(true)
    } else {
        selectAllCheckbox(false)
    }
})

for (const object of arrayInputpaginas) {

    object.addEventListener('change', () => {
        // console.log(object.checked)
        if (object.checked === false) {
            chkSelectAll.checked = false
            if (contadorInputTrue.includes(parseInt(object.id))) {
                posicaoArray = contadorInputTrue.indexOf(parseInt(object.id))
                console.log(contadorInputTrue.indexOf(parseInt(object.id)))
                contadorInputTrue.splice(posicaoArray, 1)
                console.log(contadorInputTrue)
            }
        }
        if (object.checked === true) {
            contadorInputTrue.push(parseInt(object.id))
            // console.log(object.id)
            console.log(contadorInputTrue)

            if (contadorInputTrue.length === arrayInputpaginas.length) chkSelectAll.checked = true
        }
    })
}
