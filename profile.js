// Shared mechanical interface, in mm. Keep the 0.20 mm running clearance per side.
export const pitch=25.4, half=12.55, slope=Math.tan(55*Math.PI/180)
export const face=half-2/slope, bore=face+.2, crest=12.25
// Flat-seat-0.20: the horizontal shoulder bears on the rail crest.
// The inset foot clears the tapered socket by 0.20 mm on each side.
export const seat=(crest-face)*slope, neck=crest-.2, tip=face-.2
