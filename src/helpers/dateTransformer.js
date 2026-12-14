export function dateTransformer(datum) {
    const writingDate = new Date(datum)
    const longOption = {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    }
    const updatedDate = writingDate.toLocaleDateString('nl-NL', longOption)
    return (updatedDate)
}
