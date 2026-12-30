// The LIVE counters only classify applications. A chat ride can look identical
// to a rejection on screen, but it carries no hiring decision.
export function verdict(p){
 if(!p||p.chat||p.ride||p.gift)return null
 return p.effect?'ditolak':'diterima'
}
