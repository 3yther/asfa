// Cuts the subject out of a picture with macOS's own on-device model, the one behind "Copy Subject" in Photos.
// usage: lift in.png out.png   Prints the subject's share of the picture's height. Exit 2 when it finds no subject.
import AppKit
import CoreImage
import Vision
let a = CommandLine.arguments
guard a.count == 3, let src = CIImage(contentsOf: URL(fileURLWithPath: a[1])) else { exit(1) }
let h = VNImageRequestHandler(ciImage: src), r = VNGenerateForegroundInstanceMaskRequest()
do {
    try h.perform([r])
    guard let o = r.results?.first, !o.allInstances.isEmpty else { exit(2) }
    let out = CIImage(cvPixelBuffer: try o.generateMaskedImage(ofInstances: o.allInstances, from: h, croppedToInstancesExtent: true))
    try CIContext().writePNGRepresentation(of: out, to: URL(fileURLWithPath: a[2]), format: .RGBA8, colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!)
    print(out.extent.height / src.extent.height, o.allInstances.count)
} catch { exit(3) }
