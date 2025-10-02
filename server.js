import fs from 'fs/promises'
const frasiPath = './Dati'
let frasiStr = ""

try {
    const files = await fs.readdir(frasiPath)
    if (files.length === 0) {
        console.error('Cartella vuota: nessun file da leggere.')
    } else {
        for (let i = 0; i < files.length; i++) {
            const file = await fs.readFile(`${frasiPath}/${files[i]}`, 'utf-8')
            frasiStr += `${i+1}) ${file}\n`
        }
    }
    console.log(frasiStr)
} catch (err) {
    console.error(`Errore: ${err.message}`)
    process.exitCode = 1
}