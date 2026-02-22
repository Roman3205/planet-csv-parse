// const EventEmitter = require('events')
// const emitter = new EventEmitter()

// emitter.on('race win', () => {
//     console.log('you win')
// })

// emitter.on('race', (result) => {
//     if (result === 'win') console.log('I could have done better')
// })
// process.on('exit', (data) => {
//     console.log('exit', data)
// })

// emitter.emit('race win')
// emitter.emit('race', 'win')

// const http = require('http')
// const req = http.request('http://www.baidu.com', (res) => {
//     res.on('data', (chunk) => {
//         console.log(`BODY: ${chunk}`);
//     });
//     res.on('end', () => {
//         console.log('No more data in response.');
//     });
// });
// req.end()
const {parse} = require('csv-parse')
const fs = require('fs')
const results = []
const isHabitablePlanet = (planet) => {
    return planet['koi_disposition'] === 'CONFIRMED' && planet['koi_insol'] > 0.36 && planet['koi_insol'] < 1.11 && planet['koi_prad'] < 1.6
}
fs.createReadStream('kepler_data.csv')
    .pipe(parse({comment: '#', columns: true}))
    .on('data', (data) => {
        if (isHabitablePlanet(data)) results.push(data)
    })
    .on('error', () => {
        console.log('error')
    })
    .on('end', () => {
        console.log(results.map((planet) => planet['kepler_name']))
    })