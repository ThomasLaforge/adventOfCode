import * as fs from "node:fs/promises";

const data = "[/3] [1->9] [oct] [*5] [2] [0->9] [3] [bksp] [*9]"

const isDivision = (action: string) => {
    return action.startsWith("/")
}
const isMultiplication = (action: string) => {
    return action.startsWith("*")
}
const isTransform = (action: string) => {
    return action.includes("->")
}
const isTransformUseful = (action: string, currentValue: number) => {
    if(!isTransform(action)){
        return false
    }
    const [from, to] = action.split("->")
    return currentValue === parseInt(from)
}
const isDigital = (action: string) => {
    return action.length === 1 && !isNaN(parseInt(action))
}
const isBackspace = (action: string) => {
    return action === "bksp"
}
const isOctal = (action: string) => {
    return action === "oct"
}

interface Combination {
    instructions: string[],
    result: number
}

const getAllPossibleCombinations = (instructions: string[], currentValue: number = 0, index: number = 0): number[] => {
    if(index >= 3){
        return [currentValue]
    }
    let usableInstructions = instructions.slice(index)
    if(currentValue === 0){
        usableInstructions = usableInstructions.filter(inst => isDigital(inst) || isTransformUseful(inst, currentValue))
    }
    usableInstructions = usableInstructions.filter(inst => isTransformUseful(inst, currentValue))
    usableInstructions = usableInstructions.filter(inst => !isTransform(inst) || isTransformUseful(inst, currentValue))
    return [0]
}

export const exerciceFivePartOne = (d: string = data) => {
    let results: number[] = []
    const instructions: string[] = d
        .split(" ")
        .map(instruct => instruct.slice(1, instruct.length - 1))
    console.log(instructions, instructions.map(e => parseInt(e)));
    
    // Boucle sur les instructions pour former toutes les valeurs possibles
    const results = getAllPossibleCombinations(instructions)

    return results.reduce((sum, r)=> sum + r, 0)
}

export const exerciceFivePartTwo = (filePath: string) => {
    return 0
}