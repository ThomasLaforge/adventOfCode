import { cp } from "node:fs";
import * as fs from "node:fs/promises";

export const isPatternPossible = (input: string, pattern: string) => {
    let i = 0
    // console.log('isPatternPossible', {
    //     input,
    //     pattern,
    //     i,
    //     slice: input.slice(i, i + pattern.length),
    //     patternLength: pattern.length,
    //     diff: input.length - i,
    //     min: Math.min(input.length - i, pattern.length),
    //     patternSlice: pattern.slice(0, Math.min(input.length - i, pattern.length))
    // })
    while(
        i < input.length 
        && input.slice(i, i + pattern.length) ===  pattern.slice(0, Math.min(input.length - i, pattern.length))
    ){
        i+= pattern.length
        // console.log('after i changed', {
        //     i,
        //     slice: input.slice(i, i + pattern.length),
        //     patternLength: pattern.length,
        //     diff: input.length - i,
        //     min: Math.min(input.length - i, pattern.length),
        //     patternSlice: pattern.slice(0, Math.min(input.length - i, pattern.length))
        // })
    }
    // console.log('result', {
    //     i,
    //     inputLength: input.length
    // })
    return i >= input.length
}

export const getPatternSize = (barcode: string): number => {
    const letters = barcode.split("")
        const posFirstNotJoker = letters.findIndex(letter => letter !== "?")
        const posLastNotJoker = letters.findLastIndex(letter => letter !== "?")
        const contentTrimmed = letters.slice(posFirstNotJoker, posLastNotJoker + 1)
        const lettersList = contentTrimmed.reduce((acc: string[], letter: string) => {
            if(letter !== "?" && !acc.includes(letter)){
                return [...acc, letter]
            }
            return acc
        }, [])
        console.log({
            before: barcode,
            after: contentTrimmed.join(""),
            posFirstNotJoker,
            posLastNotJoker,
            lettersList,
            lettersListNb: lettersList.length
        })
    let result = Math.max(lettersList.length, 1)

    if(result === 1){
        return result
    }
    else {
        // generate all possibilities
        let possibilities: string[] = [contentTrimmed[0]]
        for (let i = 1; i < contentTrimmed.length; i++) {
            const newPossibilities: string[] = []
            if(contentTrimmed[i] === "?"){
                possibilities.forEach((p, k) => {
                    lettersList.forEach(l => {
                        newPossibilities.push([...p, l].join(""))
                    })
                })
            }
            else {
                possibilities.forEach((p, k) => {
                    newPossibilities.push([...p, contentTrimmed[i]].join(""))
                })
            }
            possibilities = newPossibilities
        }

        // get smallest one after removing common patterns
        let allSmallest = contentTrimmed.length
        possibilities.forEach(p => {
            let smallest = 2
            while(smallest < p.length && !isPatternPossible(p, p.slice(0, smallest))){
                smallest++
            }
            if(smallest < allSmallest){
                allSmallest = smallest
            }
        })
        return allSmallest
    }
    
}

export const exerciceFourPartOne = async (filePath: string) => {
    const data = await fs.readFile(filePath, "utf8");
    const lines: string[] = data.split("\n")
    let cpt = 0
    lines.forEach(l => {
        cpt += getPatternSize(l)
    })
    return cpt
}

export const exerciceFourPartTwo = (filePath: string) => {
    let cpt = 0;
    return cpt
}