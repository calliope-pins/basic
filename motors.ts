
namespace motors // motors.ts
{
    export const c_MotorStop = 128
    export enum eDualMotor { M0, M1, M0_M1 } // muss mit v3 identisch sein


    // ========== group="Motor M0 M1 (Calliope v3)"

    //% group="Motor M0 M1 (Calliope v3)"
    //% block="Motor %motor (1 ↓ 128 ↑ 255) %speed (128 ist STOP)" weight=6
    //% speed.min=0 speed.max=255 speed.defl=128
    export function dualMotor128(motor: eDualMotor, speed: number) { // sendet nur an MotorChip, wenn der Wert sich ändert

        if (basic.between(speed, 1, 255)) {

            // let duty_percent = btf.mapInt32(speed, 1, 255, -100, 100)
            dualMotorPower_percent(motor, basic.mapInt32(speed, 1, 255, -100, 100))

            /* if (motor == eDualMotor.M0 && speed != a_DualMotorSpeed[eDualMotor.M0]) {
                a_DualMotorSpeed[eDualMotor.M0] = speed
                dualMotorPower(motor, duty_percent)
            }
            else if (motor == eDualMotor.M1 && speed != a_DualMotorSpeed[eDualMotor.M1]) {
                a_DualMotorSpeed[eDualMotor.M1] = speed
                dualMotorPower(motor, duty_percent)
            }
            else if (motor == eDualMotor.M0_M1 && (speed != a_DualMotorSpeed[eDualMotor.M0] || speed != a_DualMotorSpeed[eDualMotor.M1])) {
                a_DualMotorSpeed[eDualMotor.M0] = speed
                a_DualMotorSpeed[eDualMotor.M1] = speed
                dualMotorPower(motor, duty_percent)
            } */
        }
        else { // speed=0 oder ungültige Werte
            dualMotor128(motor, c_MotorStop) // 128
        }
    }


    let onDualMotorPowerHandler: (motor: number, duty_percent: number) => void

    export function onDualMotorPower(cb: (motor: number, duty_percent: number) => void) {
        onDualMotorPowerHandler = cb
    }


    export let a_DualMotor_percent = [0, 0] // aktueller Status




    //% group="Motor M0 M1 (Calliope v3)"
    //% block="Motor %motor %duty_percent \\%" weight=5
    //% duty_percent.shadow=speedPicker
    export function dualMotorPower_percent(motor: eDualMotor, duty_percent: number) {
        if (onDualMotorPowerHandler) { // basic-v3.ts
            if (motor == eDualMotor.M0_M1 && (a_DualMotor_percent[0] != duty_percent || a_DualMotor_percent[1] != duty_percent)) {
                a_DualMotor_percent[0] = duty_percent
                a_DualMotor_percent[1] = duty_percent
                onDualMotorPowerHandler(motor, duty_percent) // v3 Ereignis Block auslösen, nur wenn benutzt
            }
            else if (motor == eDualMotor.M0 && a_DualMotor_percent[0] != duty_percent) {
                a_DualMotor_percent[0] = duty_percent
                onDualMotorPowerHandler(motor, duty_percent) // v3 Ereignis Block auslösen, nur wenn benutzt
            }
            else if (motor == eDualMotor.M1 && a_DualMotor_percent[1] != duty_percent) {
                a_DualMotor_percent[1] = duty_percent
                onDualMotorPowerHandler(motor, duty_percent) // v3 Ereignis Block auslösen, nur wenn benutzt
            }
            // if (onDualMotorPowerHandler)
            //     onDualMotorPowerHandler(motor, duty_percent) // v3 Ereignis Block auslösen, nur wenn benutzt
        }
    }

} // motors.ts
