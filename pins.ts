
namespace pins { // pins.ts


    // ========== group="Digital"

    export enum eDigitalPins { // Pins gültig für alle Modelle, unterscheiden sich bei v3 im Enum Wert
        P0 = DigitalPin.P0,
        P1 = DigitalPin.P1,
        P2 = DigitalPin.P2,
        P3 = DigitalPin.P3,
        //% block="C16 Grove RX"
        C16 = DigitalPin.C16,
        //% block="C17 Grove TX"
        C17 = DigitalPin.C17
    }

    //% blockId=pins_eDigitalPins block="%pin" xblockHidden=true
    export function pins_eDigitalPins(pin: eDigitalPins): number {
        return pin
    }

    //% group="Digital" subcategory=Erweiterung
    //% block="Digital Pin %pin %on" weight=3
    //% pin.shadow=pins_eDigitalPins
    //% on.shadow=toggleOnOff
    export function pinDigitalWrite(pin: number, on: boolean) {
        pins.digitalWritePin(<DigitalPin>pin, on ? 1 : 0)
    }

    //% group="Digital" subcategory=Erweiterung
    //% block="Digital Pin %pin" weight=2
    //% pin.shadow=pins_eDigitalPins
    export function pinDigitalRead(pin: number) {
        return pins.digitalReadPin(pin) == 1
    }

    // === blockHidden=true

    //% blockId=pins_DigitalPin 
    //% group="Digital" subcategory=Erweiterung
    //% block="%pin" weight=1
    //% blockSetVariable=digitalPin
    export function pins_DigitalPin(pin: DigitalPin) {
        return pin
    }



    // ========== group="Analog"

    export enum eAnalogPins { // Pins gültig für alle Modelle, unterscheiden sich bei v3 im Enum Wert
        P1 = AnalogPin.P1,
        P2 = AnalogPin.P2,
        C4 = AnalogPin.C4,
        //% block="C16 Grove RX"
        C16 = AnalogPin.C16,
    }

    //% blockId=pins_eAnalogPins block="%pin" xblockHidden=true
    export function pins_eAnalogPins(pin: eAnalogPins): number {
        return pin
    }


    //% group="Analog" subcategory=Erweiterung
    //% block="Analog Pin %pin" weight=2
    //% pin.shadow=pins_eAnalogPins
    export function pinAnalogRead(pin: number) {
        return pins.analogReadPin(pin)
    }

    // blockHidden=true

    //% group="Analog" subcategory=Erweiterung
    //% block="%pin" weight=1
    //% blockSetVariable=analogPin
    export function pins_AnalogPin(pin: AnalogPin) {
        return pin
    }

    // ========== group="Servo"

    //% group="Servo" subcategory=Erweiterung
    //% block="Servo PWM %pin Winkel %winkel °" weight=2
    //% pin.shadow=pins_eAnalogPins
    //% winkel.min=45 winkel.max=135 winkel.defl=90
    export function pinServo(pin: number, winkel: number) {
        pins.servoWritePin(pin, winkel)
    }

} // pins.ts
