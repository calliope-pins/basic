
namespace basic // basic.ts
{


    let q_showString = "" // der zuletzt angezeigte Text

    //% group="LED matrix"
    //% block="zeige Text wenn geändert %text" blockGap=8 weight=96
    //% text.shadow=basic_text
    export function zeige_text(text: any) {
        let tx = convertToText(text)
        if (q_showString != tx) {
            q_showString = tx
            basic.showString(tx)
        }
    }



    // ========== group="Funktionen" subcategory=Funktionen

    //% blockId=basic_text block="%s" subcategory=Funktionen blockHidden=true
    export function basic_text(s: string): string { return s }

    //% group="Kommentar" subcategory=Funktionen
    //% block="// %text" weight=9
    //% text.shadow=basic_text
    export function comment(text: any): void { }



    //% group="ASCII HEX konvertieren" subcategory=Funktionen
    //% block="Text %text → Zeichencode || Index %index" weight=6
    //% index.defl=0
    export function charCodeAt(text: string, index = 0): number {
        return text.charCodeAt(index)
    }

    //% group="ASCII HEX konvertieren" subcategory=Funktionen
    //% block="Zeichencode %code → Text (1 Zeichen)" weight=5
    export function fromCharCode(code: number): string {
        return String.fromCharCode(code)
    }

    //% group="ASCII HEX konvertieren" subcategory=Funktionen
    //% block="Zahl %value → HEX %format" weight=4
    //% format.defl=NumberFormat.UInt8LE
    export function to_hex(value: number, format: NumberFormat): string {
        let bu = Buffer.create(Buffer.sizeOfNumberFormat(format))
        bu.setNumber(format, 0, value)
        return bu.toHex()
    }

    //% group="ASCII HEX konvertieren" subcategory=Funktionen
    //% block="HEX %text → Zahl || radix %radix" weight=3
    //% radix.defl=16 radix.min=2 radix.max=36
    export function parse_int(text: string, radix = 16): number {
        return parseInt(text, radix)
    }

    //% group="ASCII HEX konvertieren" subcategory=Funktionen
    //% block="Großbuchstaben %text" weight=2
    export function toUpperCase(text: string): string {
        let result = ""
        for (let i = 0; i < text.length; i++) {
            let code = text.charCodeAt(i)
            if (between(code, 97, 122))
                result += String.fromCharCode(code - 32)
            else
                result += text.charAt(i)
        }
        return result
    }


    //% group="Logik (boolean)" subcategory=Funktionen
    //% block="Simulator" weight=7
    export function simulator() {
        return "€".charCodeAt(0) == 8364
    }

    //% group="Logik (boolean)" subcategory=Funktionen
    //% block="%i0 zwischen %i1 und %i2" weight=6
    export function between(i0: number, i1: number, i2: number): boolean {
        return (i0 >= i1 && i0 <= i2)
    }

    //% group="Mathematik (number)" subcategory=Funktionen
    //% block="isNaN %x " weight=5
    export function isNaN(x: any) {
        return Number.isNaN(x)
    }

    //% group="Mathematik (number)" subcategory=Funktionen
    //% block="runden %x Kommastellen %digits" weight=4
    export function roundWithPrecision(x: number, digits: number): number {
        return Math.roundWithPrecision(x, digits)
    }

    //% group="Mathematik (number)" subcategory=Funktionen
    //% block="mapInt32 %value|from low %fromLow|high %fromHigh|to low %toLow|high %toHigh" weight=3
    //% fromLow.defl=1 fromHigh.defl=255 toLow.defl=-100 toHigh.defl=100
    //% inlineInputMode=inline
    export function mapInt32(value: number, fromLow: number, fromHigh: number, toLow: number, toHigh: number): number {
        // return ((value - fromLow) * (toHigh - toLow)) / (fromHigh - fromLow) + toLow
        return Math.idiv(Math.imul(value - fromLow, toHigh - toLow), fromHigh - fromLow) + toLow
    }

    //% group="Mathematik (number)" subcategory=Funktionen
    //% block="π" weight=2
    export function pi(): number {
        return Math.PI
    }

} // basic.ts
