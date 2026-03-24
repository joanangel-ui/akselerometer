basic.forever(function () {
    basic.clearScreen()
    led.plot(Math.map(input.acceleration(Dimension.X), -1024, 1024, 0, 5), Math.map(input.acceleration(Dimension.Y), -1024, 1024, 0, 5))
})
