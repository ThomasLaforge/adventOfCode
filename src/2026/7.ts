import * as fs from "node:fs/promises";

interface Coord {
    x: number,
    y: number
}

interface CityInstruct {
    city: string,
    type: "diff" | "fix" | "between",
    source?: string,
    coordinates?: Coord,
    citiesBetween: [string, string]
}

let lines: CityInstruct[] = []

const getLocation = (cityName: string) : Coord => {
    const city = lines.find(l => l.city === cityName) as CityInstruct
    console.log({
        city
    })
    if(city.type === "between"){
        const cityA = lines.find(l => city.citiesBetween[0] === l.city) as CityInstruct
        const cityB = lines.find(l => city.citiesBetween[1] === l.city) as CityInstruct

        const locationA = getLocation(cityA.city)
        const locationB = getLocation(cityB.city)

        return {
            x: (locationA.x + locationB.x) / 2,
            y: (locationA.y + locationB.y) / 2,
        }
    }
    else if(city.type === "diff"){
        const locationSource = getLocation(city.source as string)
        return {
            x: (locationSource.x + city.coordinates!.x),
            y: locationSource.y + city.coordinates!.y
        }
    }
    else {
        return city.coordinates!
    }
}

export const exerciceSevenPartOne = async (filePath: string) => {
    const data = await fs.readFile(filePath, "utf8");
    const lineData: string[] = data.split("\n")
    // WBC is between RPFCB and JNQPVW
    // STNHG is +26,-178 from SGVMQ
    // KH is at 13345,19038
    lines = lineData.map((l: string) => {
        const splitted = l.split(" ")
        if(l.includes("and")){
            return {
                city: splitted[0],
                type: "between",
                citiesBetween: [splitted[3], splitted[5]]
            } as CityInstruct
        }
        else if(l.includes("at")){
            const [xStr, yStr] = splitted[splitted.length - 1].split(",")
            return {
                city: splitted[0],
                type: "fix",
                coordinates: {
                    x: parseInt(xStr),
                    y: parseInt(yStr)
                }
            } as CityInstruct
        }
        else {
            const [xStr, yStr] = splitted[2].split(",")

            return {
                city: splitted[0],
                type: "diff",
                source: splitted[splitted.length - 1],
                coordinates: {
                    x: parseInt(xStr),
                    y: parseInt(yStr)
                }
            } as CityInstruct
        }
    })

    const shovelLocation = getLocation("X") 
    return shovelLocation.x + "," + shovelLocation.y
}