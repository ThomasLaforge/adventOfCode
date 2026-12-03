const data = "obovrbrrorbybvborbybobrrbyoryyorbboyrybyyryvbyvoryyboyrbrvoobyrbroryoyobvvyooybbyvorvryvroororoooobbyvyryvboryyvbyvvorrbbryobooovvvyrvbobryyvbrobrrybbryrovbvoorooyrrborbrobrrbyvrryyrooborvrvrvrrrbryroybbrybyorbvyrrrybybrroyborryoyrboobbyybbyyvooryrrbvvborybyrororovyvvroyboybvovovvbrvvvoybbrrryoryrbyrbroboyorboyvvyrvbrvyrorryoovyrbrrobrrooobybbbbbbyoyorryrrovbyybbbyroobbyryroorvbvrrbboyyyrvbobybvybyyrrorbyyyyboyyybvryvoobvybovobrrrovbovrvoyrvvbyobbyorbbrybbyryyvovobororyrvyrrroyyvbyyorrrrrbyyryyoovvrrovobovoyyrobboyobybvryybyybyrbovooyyvrrrbrrybooybrvyyoryyoroyybvyvorvvbyyoyvovbbyrvbovrbyvoyrvbvvooyoryyrrbbbyobovrvvyoyrrbyyrvvbybvyobovbyyvorobrybbrorrbbbrvorvoyyybryrrrrbrobyyyrbbryvvobbbvybvvbrrbbrrrorrvyrbbrrbrrrbvbvbrbbbyvrorvoyovroyyryyvbbyybvoyybbyrobyobrbvbyybyyryrvbyrbrbrbyorybyyorryybrrbrbvyyvbbvyybvyoobyrvbovborbbyoybrrvyyvbyvrborvrbbbryvyryyoyvrvyrvyyrrybrorovovbvvvobooyvrvbyyoyrybrrobbvybvvvbryobboyrbrbyoyvvvboybrbrbbobybyyrbroyvbyvovrvbvbooovovbryobovrrryoryrybrybbvrvyrbvybrbrobobbyovrbbrrbbbryyorrbbvbyyorvvrrbbbborbovvrovvorooorro"

const pattern = "roygbv"

const realModulo = (n: number, m: number) => {
  return ((n % m) + m) % m;
}

export const exerciceTwoPartOne = (d: string = data) => {
  let oldIndex = 0;
  return d.split("").reduce((score, color) => {
    const colorIndex = pattern.indexOf(color)
    const diff = realModulo(colorIndex - oldIndex, pattern.length) 
    oldIndex = colorIndex
    return score + (diff === 0 ? pattern.length : diff)
  }, 0)
}

export const exerciceTwoPartTwo = (d: string = data) => {
  const nbByLetter = d.split("").reduce((res: {[key: string]: any}, val) => {
    const newRes = {...res}
    if(Object.hasOwn(newRes, val)){
      newRes[val]++
    }
    else {
      newRes[val] = 1
    }
    return newRes
  }, {})
  const patternNewOrder = "rvbgyo"
  
  let longerD = patternNewOrder.split("").reduce((res, letter) => {
    return res + new Array(nbByLetter[letter] || 0).fill(letter).join("")
  }, "")

  return exerciceTwoPartOne(longerD)
}