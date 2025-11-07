import { HashRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { CategoryPage } from './pages/CategoryPage';

// Mathematics Tools
import { Calculator } from './components/tools/mathematics/Calculator';
import { QuadraticSolver } from './components/tools/mathematics/QuadraticSolver';
import { AreaCalculator } from './components/tools/mathematics/AreaCalculator';
import { PercentageCalculator } from './components/tools/mathematics/PercentageCalculator';
import { RuleOfThreeDirect } from './components/tools/mathematics/RuleOfThreeDirect';
import { RuleOfThreeInverse } from './components/tools/mathematics/RuleOfThreeInverse';
import { TrigonometricFunctions } from './components/tools/mathematics/TrigonometricFunctions';
import { AngleConverter } from './components/tools/mathematics/AngleConverter';

// Colors Tools
import { RandomColor } from './components/tools/colors/RandomColor';
import { TetradicColors } from './components/tools/colors/TetradicColors';
import { SplitComplementary } from './components/tools/colors/SplitComplementary';
import { MonochromaticColors } from './components/tools/colors/MonochromaticColors';
import { SquareColors } from './components/tools/colors/SquareColors';
import { ColorTemperature } from './components/tools/colors/ColorTemperature';
import { ColorContrastChecker } from './components/tools/colors/ColorContrastChecker';
import { ColorHarmony } from './components/tools/colors/ColorHarmony';
import { ColorShades } from './components/tools/colors/ColorShades';
import { LightenDarken } from './components/tools/colors/LightenDarken';
import { GradientGenerator } from './components/tools/colors/GradientGenerator';
import { InvertColor } from './components/tools/colors/InvertColor';
import { BlendColors } from './components/tools/colors/BlendColors';
import { ComplementaryColors } from './components/tools/colors/ComplementaryColors';
import { HexToRGB } from './components/tools/colors/HexToRGB';
import { RGBToHex } from './components/tools/colors/RGBToHex';
import { TriadColors } from './components/tools/colors/TriadColors';
import { AnalogousColors } from './components/tools/colors/AnalogousColors';
import { ColorPalette } from './components/tools/colors/ColorPalette';
import { ColorMixer } from './components/tools/colors/ColorMixer';

// Text Tools
import { CountWords } from './components/tools/text/CountWords';
import { MarkdownToHTML } from './components/tools/text/MarkdownToHTML';
import { HTMLToMarkdown } from './components/tools/text/HTMLToMarkdown';
import { Base64EncodeText } from './components/tools/text/Base64EncodeText';
import { Base64DecodeText } from './components/tools/text/Base64DecodeText';
import { ROT13Cipher } from './components/tools/text/ROT13Cipher';
import { TextStatistics } from './components/tools/text/TextStatistics';
import { ReverseList } from './components/tools/text/ReverseList';
import { SortList } from './components/tools/text/SortList';
import { CaseConverter } from './components/tools/text/CaseConverter';
import { FindReplace } from './components/tools/text/FindReplace';
import { RemoveDuplicates } from './components/tools/text/RemoveDuplicates';
import { RepeatText } from './components/tools/text/RepeatText';
import { RemoveWhitespace } from './components/tools/text/RemoveWhitespace';
import { AddTextToLines } from './components/tools/text/AddTextToLines';
import { RemoveLineBreaks } from './components/tools/text/RemoveLineBreaks';
import { CountLines } from './components/tools/text/CountLines';
import { SlugGenerator } from './components/tools/text/SlugGenerator';
import { ExtractEmails } from './components/tools/text/ExtractEmails';
import { TextDiff } from './components/tools/text/TextDiff';

// Numbers Tools
import { GenerateList } from './components/tools/numbers/GenerateList';
import { FactorialCalculator } from './components/tools/numbers/FactorialCalculator';
import { FibonacciGenerator } from './components/tools/numbers/FibonacciGenerator';
import { PrimeChecker } from './components/tools/numbers/PrimeChecker';
import { GCDCalculator } from './components/tools/numbers/GCDCalculator';
import { BinaryConverter } from './components/tools/numbers/BinaryConverter';
import { SortNumbers } from './components/tools/numbers/SortNumbers';
import { MinMaxList } from './components/tools/numbers/MinMaxList';
import { AverageList } from './components/tools/numbers/AverageList';
import { HexConverter } from './components/tools/numbers/HexConverter';
import { RomanNumerals } from './components/tools/numbers/RomanNumerals';
import { OctalConverter } from './components/tools/numbers/OctalConverter';
import { ScientificNotation } from './components/tools/numbers/ScientificNotation';

// Datetime Tools
import { Stopwatch } from './components/tools/datetime/Stopwatch';
import { WorldClock } from './components/tools/datetime/WorldClock';
import { AgeCalculator } from './components/tools/datetime/AgeCalculator';
import { DaysUntil } from './components/tools/datetime/DaysUntil';
import { DateDifference } from './components/tools/datetime/DateDifference';
import { Timer } from './components/tools/datetime/Timer';
import { UnixToDate } from './components/tools/datetime/UnixToDate';
import { DateToUnix } from './components/tools/datetime/DateToUnix';

// Images Tools
import { FlipImage } from './components/tools/images/FlipImage';
import { ConvertToWebP } from './components/tools/images/ConvertToWebP';
import { ConvertToPNG } from './components/tools/images/ConvertToPNG';
import { ConvertToJPEG } from './components/tools/images/ConvertToJPEG';
import { ImageMetadata } from './components/tools/images/ImageMetadata';
import { BatchResize } from './components/tools/images/BatchResize';
import { AddTextOverlay } from './components/tools/images/AddTextOverlay';
import { ImageCollage } from './components/tools/images/ImageCollage';
import { ImageCompare } from './components/tools/images/ImageCompare';
import { CircularCrop } from './components/tools/images/CircularCrop';
import { RoundedCrop } from './components/tools/images/RoundedCrop';
import { ImagePadding } from './components/tools/images/ImagePadding';
import { ImageTrim } from './components/tools/images/ImageTrim';
import { ImageFlip2 } from './components/tools/images/ImageFlip2';
import { ContrastAutoAdjust } from './components/tools/images/ContrastAutoAdjust';
import { BrightnessAutoAdjust } from './components/tools/images/BrightnessAutoAdjust';
import { SaturationAdjust } from './components/tools/images/SaturationAdjust';
import { HueRotate } from './components/tools/images/HueRotate';
import { ImageScale } from './components/tools/images/ImageScale';
import { ImageDimensions } from './components/tools/images/ImageDimensions';
import { ImageInfo } from './components/tools/images/ImageInfo';
import { GrayscaleImage } from './components/tools/images/GrayscaleImage';
import { BrightnessImage } from './components/tools/images/BrightnessImage';
import { ContrastImage } from './components/tools/images/ContrastImage';
import { SepiaImage } from './components/tools/images/SepiaImage';
import { BlurImage } from './components/tools/images/BlurImage';
import { RotateImage } from './components/tools/images/RotateImage';
import { ResizeImage } from './components/tools/images/ResizeImage';
import { InvertColorsImage } from './components/tools/images/InvertColorsImage';
import { CropImage } from './components/tools/images/CropImage';
import { EdgeDetection } from './components/tools/images/EdgeDetection';
import { SharpenImage } from './components/tools/images/SharpenImage';
import { NoiseReduction } from './components/tools/images/NoiseReduction';
import { RoundCornersImage } from './components/tools/images/RoundCornersImage';
import { SolarizeEffect } from './components/tools/images/SolarizeEffect';
import { ThresholdEffect } from './components/tools/images/ThresholdEffect';
import { PixelateEffect } from './components/tools/images/PixelateEffect';
import { VignetteEffect } from './components/tools/images/VignetteEffect';
import { TiltShift } from './components/tools/images/TiltShift';
import { EmbossEffect } from './components/tools/images/EmbossEffect';
import { PosterizeEffect } from './components/tools/images/PosterizeEffect';
import { GlowEffect } from './components/tools/images/GlowEffect';
import { EqualizeImage } from './components/tools/images/EqualizeImage';
import { AdjustHSL } from './components/tools/images/AdjustHSL';
import { RGBChannels } from './components/tools/images/RGBChannels';
import { ImageHistogram } from './components/tools/images/ImageHistogram';
import { CensorPhoto } from './components/tools/images/CensorPhoto';
import { OverlayImages } from './components/tools/images/OverlayImages';
import { DuotoneEffect } from './components/tools/images/DuotoneEffect';
import { SplitImage } from './components/tools/images/SplitImage';
import { MirrorImage } from './components/tools/images/MirrorImage';
import { OilPaintingEffect } from './components/tools/images/OilPaintingEffect';
import { WatercolorEffect } from './components/tools/images/WatercolorEffect';
import { CartoonEffect } from './components/tools/images/CartoonEffect';
import { SketchEffect } from './components/tools/images/SketchEffect';
import { NeonGlowEffect } from './components/tools/images/NeonGlowEffect';
import { VintageEffect } from './components/tools/images/VintageEffect';
import { ChromaticAberration } from './components/tools/images/ChromaticAberration';
import { MotionBlur } from './components/tools/images/MotionBlur';
import { FilmGrainEffect } from './components/tools/images/FilmGrainEffect';
import { HalftoneEffect } from './components/tools/images/HalftoneEffect';
import { ColorSplash } from './components/tools/images/ColorSplash';
import { CrossProcessEffect } from './components/tools/images/CrossProcessEffect';
import { InfraredEffect } from './components/tools/images/InfraredEffect';
import { ThermalEffect } from './components/tools/images/ThermalEffect';
import { BorderImage } from './components/tools/images/BorderImage';
import { ShadowImage } from './components/tools/images/ShadowImage';
import { FrameImage } from './components/tools/images/FrameImage';
import { PolaroidEffect } from './components/tools/images/PolaroidEffect';
import { ReflectionEffect } from './components/tools/images/ReflectionEffect';
import { PerspectiveTransform } from './components/tools/images/PerspectiveTransform';
import { FisheyeEffect } from './components/tools/images/FisheyeEffect';
import { BulgePinchEffect } from './components/tools/images/BulgePinchEffect';
import { SwirlEffect } from './components/tools/images/SwirlEffect';
import { WaveDistortion } from './components/tools/images/WaveDistortion';
import { RippleEffect } from './components/tools/images/RippleEffect';
import { MosaicEffect } from './components/tools/images/MosaicEffect';
import { StainedGlassEffect } from './components/tools/images/StainedGlassEffect';
import { CrystalizeEffect } from './components/tools/images/CrystalizeEffect';
import { AsciiArtConverter } from './components/tools/images/AsciiArtConverter';
import { AddWatermark } from './components/tools/images/AddWatermark';
import { CompressImage } from './components/tools/images/CompressImage';
import { RemoveBackground } from './components/tools/images/RemoveBackground';
import { ChangeImageFormat } from './components/tools/images/ChangeImageFormat';
import { ImageToDataURL } from './components/tools/images/ImageToDataURL';
import { ColorizeImage } from './components/tools/images/ColorizeImage';
import { ReduceColors } from './components/tools/images/ReduceColors';
import { DetectEdges } from './components/tools/images/DetectEdges';
import { ImageNegative } from './components/tools/images/ImageNegative';
import { AutoEnhance } from './components/tools/images/AutoEnhance';

// Randomness Tools
import { PasswordGenerator } from './components/tools/randomness/PasswordGenerator';
import { RandomColorGenerator } from './components/tools/randomness/RandomColorGenerator';
import { ShuffleList } from './components/tools/randomness/ShuffleList';
import { PickRandom } from './components/tools/randomness/PickRandom';
import { RandomPercentage } from './components/tools/randomness/RandomPercentage';
import { DiceRoller } from './components/tools/randomness/DiceRoller';
import { RandomNumber } from './components/tools/randomness/RandomNumber';
import { CoinFlipper } from './components/tools/randomness/CoinFlipper';
import { RandomString } from './components/tools/randomness/RandomString';
import { UUIDGenerator } from './components/tools/randomness/UUIDGenerator';
import { LoremIpsumGenerator } from './components/tools/randomness/LoremIpsumGenerator';

// Files Tools
import { Base64Encoder } from './components/tools/files/Base64Encoder';
import { SHA256Generator } from './components/tools/files/SHA256Generator';
import { FileCompare } from './components/tools/files/FileCompare';
import { FileHashGenerator } from './components/tools/files/FileHashGenerator';
import { MD5Generator } from './components/tools/files/MD5Generator';

// Programming Tools
import { JSONFormatter } from './components/tools/programming/JSONFormatter';
import { URLEncoder } from './components/tools/programming/URLEncoder';
import { URLDecoder } from './components/tools/programming/URLDecoder';
import { CodeBeautifier } from './components/tools/programming/CodeBeautifier';

// Video Tools
import { ScreenRecorder } from './components/tools/video/ScreenRecorder';

function App() {
  return (
    <ThemeProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            
            {/* Category Pages */}
            <Route path="/:categoryId" element={<CategoryPage />} />
            
            {/* Mathematics Tools */}
            <Route path="/mathematics/calculator" element={<Calculator />} />
            <Route path="/mathematics/quadratic" element={<QuadraticSolver />} />
            <Route path="/mathematics/area-calculator" element={<AreaCalculator />} />
            <Route path="/mathematics/percentage" element={<PercentageCalculator />} />
            <Route path="/mathematics/rule-three-direct" element={<RuleOfThreeDirect />} />
            <Route path="/mathematics/rule-three-inverse" element={<RuleOfThreeInverse />} />
            <Route path="/mathematics/trigonometric" element={<TrigonometricFunctions />} />
            <Route path="/mathematics/angle-converter" element={<AngleConverter />} />
            
            {/* Colors Tools */}
            <Route path="/colors/random" element={<RandomColor />} />
            <Route path="/colors/lighten-darken" element={<LightenDarken />} />
            <Route path="/colors/gradient" element={<GradientGenerator />} />
            <Route path="/colors/invert" element={<InvertColor />} />
            <Route path="/colors/blend" element={<BlendColors />} />
            <Route path="/colors/complementary" element={<ComplementaryColors />} />
            <Route path="/colors/hex-to-rgb" element={<HexToRGB />} />
            <Route path="/colors/rgb-to-hex" element={<RGBToHex />} />
            <Route path="/colors/triad" element={<TriadColors />} />
            <Route path="/colors/analogous" element={<AnalogousColors />} />
            <Route path="/colors/palette" element={<ColorPalette />} />
            <Route path="/colors/mixer" element={<ColorMixer />} />
            <Route path="/colors/tetradic" element={<TetradicColors />} />
            <Route path="/colors/split-complementary" element={<SplitComplementary />} />
            <Route path="/colors/monochromatic" element={<MonochromaticColors />} />
            <Route path="/colors/square" element={<SquareColors />} />
            <Route path="/colors/temperature" element={<ColorTemperature />} />
            <Route path="/colors/contrast-checker" element={<ColorContrastChecker />} />
            <Route path="/colors/harmony" element={<ColorHarmony />} />
            <Route path="/colors/shades" element={<ColorShades />} />
            
            {/* Text Tools */}
            <Route path="/text/count-words" element={<CountWords />} />
            <Route path="/text/markdown-to-html" element={<MarkdownToHTML />} />
            <Route path="/text/html-to-markdown" element={<HTMLToMarkdown />} />
            <Route path="/text/base64-encode" element={<Base64EncodeText />} />
            <Route path="/text/base64-decode" element={<Base64DecodeText />} />
            <Route path="/text/rot13" element={<ROT13Cipher />} />
            <Route path="/text/statistics" element={<TextStatistics />} />
            <Route path="/text/reverse-list" element={<ReverseList />} />
            <Route path="/text/sort-list" element={<SortList />} />
            <Route path="/text/case-converter" element={<CaseConverter />} />
            <Route path="/text/find-replace" element={<FindReplace />} />
            <Route path="/text/remove-duplicates" element={<RemoveDuplicates />} />
            <Route path="/text/repeat-text" element={<RepeatText />} />
            <Route path="/text/remove-whitespace" element={<RemoveWhitespace />} />
            <Route path="/text/add-text" element={<AddTextToLines />} />
            <Route path="/text/remove-line-breaks" element={<RemoveLineBreaks />} />
            <Route path="/text/count-lines" element={<CountLines />} />
            <Route path="/text/slug-generator" element={<SlugGenerator />} />
            <Route path="/text/extract-emails" element={<ExtractEmails />} />
            <Route path="/text/text-diff" element={<TextDiff />} />
            
            {/* Numbers Tools */}
            <Route path="/numbers/generate-list" element={<GenerateList />} />
            <Route path="/numbers/factorial" element={<FactorialCalculator />} />
            <Route path="/numbers/fibonacci" element={<FibonacciGenerator />} />
            <Route path="/numbers/prime-checker" element={<PrimeChecker />} />
            <Route path="/numbers/gcd" element={<GCDCalculator />} />
            <Route path="/numbers/binary" element={<BinaryConverter />} />
            <Route path="/numbers/sort" element={<SortNumbers />} />
            <Route path="/numbers/min-max" element={<MinMaxList />} />
            <Route path="/numbers/average" element={<AverageList />} />
            <Route path="/numbers/hexadecimal" element={<HexConverter />} />
            <Route path="/numbers/roman" element={<RomanNumerals />} />
            <Route path="/numbers/octal" element={<OctalConverter />} />
            <Route path="/numbers/scientific" element={<ScientificNotation />} />
            
            {/* Datetime Tools */}
            <Route path="/datetime/stopwatch" element={<Stopwatch />} />
            <Route path="/datetime/world-clock" element={<WorldClock />} />
            <Route path="/datetime/age" element={<AgeCalculator />} />
            <Route path="/datetime/days-until" element={<DaysUntil />} />
            <Route path="/datetime/difference" element={<DateDifference />} />
            <Route path="/datetime/timer" element={<Timer />} />
            <Route path="/datetime/unix-to-date" element={<UnixToDate />} />
            <Route path="/datetime/date-to-unix" element={<DateToUnix />} />
            
            {/* Images Tools */}
            <Route path="/images/flip" element={<FlipImage />} />
            <Route path="/images/convert-webp" element={<ConvertToWebP />} />
            <Route path="/images/convert-png" element={<ConvertToPNG />} />
            <Route path="/images/convert-jpeg" element={<ConvertToJPEG />} />
            <Route path="/images/metadata" element={<ImageMetadata />} />
            <Route path="/images/batch-resize" element={<BatchResize />} />
            <Route path="/images/text-overlay" element={<AddTextOverlay />} />
            <Route path="/images/collage" element={<ImageCollage />} />
            <Route path="/images/compare" element={<ImageCompare />} />
            <Route path="/images/circular-crop" element={<CircularCrop />} />
            <Route path="/images/rounded-crop" element={<RoundedCrop />} />
            <Route path="/images/padding" element={<ImagePadding />} />
            <Route path="/images/trim" element={<ImageTrim />} />
            <Route path="/images/flip2" element={<ImageFlip2 />} />
            <Route path="/images/auto-contrast" element={<ContrastAutoAdjust />} />
            <Route path="/images/auto-brightness" element={<BrightnessAutoAdjust />} />
            <Route path="/images/saturation" element={<SaturationAdjust />} />
            <Route path="/images/hue-rotate" element={<HueRotate />} />
            <Route path="/images/scale" element={<ImageScale />} />
            <Route path="/images/dimensions" element={<ImageDimensions />} />
            <Route path="/images/info" element={<ImageInfo />} />
            <Route path="/images/grayscale" element={<GrayscaleImage />} />
            <Route path="/images/brightness" element={<BrightnessImage />} />
            <Route path="/images/contrast" element={<ContrastImage />} />
            <Route path="/images/sepia" element={<SepiaImage />} />
            <Route path="/images/blur" element={<BlurImage />} />
            <Route path="/images/rotate" element={<RotateImage />} />
            <Route path="/images/resize" element={<ResizeImage />} />
            <Route path="/images/invert-colors" element={<InvertColorsImage />} />
            <Route path="/images/crop" element={<CropImage />} />
            <Route path="/images/edge-detection" element={<EdgeDetection />} />
            <Route path="/images/sharpen" element={<SharpenImage />} />
            <Route path="/images/noise-reduction" element={<NoiseReduction />} />
            <Route path="/images/round-corners" element={<RoundCornersImage />} />
            <Route path="/images/solarize" element={<SolarizeEffect />} />
            <Route path="/images/threshold" element={<ThresholdEffect />} />
            <Route path="/images/pixelate" element={<PixelateEffect />} />
            <Route path="/images/vignette" element={<VignetteEffect />} />
            <Route path="/images/tilt-shift" element={<TiltShift />} />
            <Route path="/images/emboss" element={<EmbossEffect />} />
            <Route path="/images/posterize" element={<PosterizeEffect />} />
            <Route path="/images/glow" element={<GlowEffect />} />
            <Route path="/images/equalize" element={<EqualizeImage />} />
            <Route path="/images/adjust-hsl" element={<AdjustHSL />} />
            <Route path="/images/rgb-channels" element={<RGBChannels />} />
            <Route path="/images/histogram" element={<ImageHistogram />} />
            <Route path="/images/censor" element={<CensorPhoto />} />
            <Route path="/images/overlay" element={<OverlayImages />} />
            <Route path="/images/duotone" element={<DuotoneEffect />} />
            <Route path="/images/split" element={<SplitImage />} />
            <Route path="/images/mirror" element={<MirrorImage />} />
            <Route path="/images/oil-painting" element={<OilPaintingEffect />} />
            <Route path="/images/watercolor" element={<WatercolorEffect />} />
            <Route path="/images/cartoon" element={<CartoonEffect />} />
            <Route path="/images/sketch" element={<SketchEffect />} />
            <Route path="/images/neon-glow" element={<NeonGlowEffect />} />
            <Route path="/images/vintage" element={<VintageEffect />} />
            <Route path="/images/chromatic-aberration" element={<ChromaticAberration />} />
            <Route path="/images/motion-blur" element={<MotionBlur />} />
            <Route path="/images/film-grain" element={<FilmGrainEffect />} />
            <Route path="/images/halftone" element={<HalftoneEffect />} />
            <Route path="/images/color-splash" element={<ColorSplash />} />
            <Route path="/images/cross-process" element={<CrossProcessEffect />} />
            <Route path="/images/infrared" element={<InfraredEffect />} />
            <Route path="/images/thermal" element={<ThermalEffect />} />
            <Route path="/images/border" element={<BorderImage />} />
            <Route path="/images/shadow" element={<ShadowImage />} />
            <Route path="/images/frame" element={<FrameImage />} />
            <Route path="/images/polaroid" element={<PolaroidEffect />} />
            <Route path="/images/reflection" element={<ReflectionEffect />} />
            <Route path="/images/perspective" element={<PerspectiveTransform />} />
            <Route path="/images/fisheye" element={<FisheyeEffect />} />
            <Route path="/images/bulge-pinch" element={<BulgePinchEffect />} />
            <Route path="/images/swirl" element={<SwirlEffect />} />
            <Route path="/images/wave" element={<WaveDistortion />} />
            <Route path="/images/ripple" element={<RippleEffect />} />
            <Route path="/images/mosaic" element={<MosaicEffect />} />
            <Route path="/images/stained-glass" element={<StainedGlassEffect />} />
            <Route path="/images/crystalize" element={<CrystalizeEffect />} />
            <Route path="/images/ascii-art" element={<AsciiArtConverter />} />
            <Route path="/images/watermark" element={<AddWatermark />} />
            <Route path="/images/compress" element={<CompressImage />} />
            <Route path="/images/remove-bg" element={<RemoveBackground />} />
            <Route path="/images/change-format" element={<ChangeImageFormat />} />
            <Route path="/images/to-dataurl" element={<ImageToDataURL />} />
            <Route path="/images/colorize" element={<ColorizeImage />} />
            <Route path="/images/reduce-colors" element={<ReduceColors />} />
            <Route path="/images/detect-edges" element={<DetectEdges />} />
            <Route path="/images/negative" element={<ImageNegative />} />
            <Route path="/images/auto-enhance" element={<AutoEnhance />} />
            
            {/* Randomness Tools */}
            <Route path="/randomness/password" element={<PasswordGenerator />} />
            <Route path="/randomness/random-color-gen" element={<RandomColorGenerator />} />
            <Route path="/randomness/shuffle" element={<ShuffleList />} />
            <Route path="/randomness/pick-random" element={<PickRandom />} />
            <Route path="/randomness/random-percent" element={<RandomPercentage />} />
            <Route path="/randomness/dice" element={<DiceRoller />} />
            <Route path="/randomness/number" element={<RandomNumber />} />
            <Route path="/randomness/coin-flip" element={<CoinFlipper />} />
            <Route path="/randomness/string" element={<RandomString />} />
            <Route path="/randomness/uuid" element={<UUIDGenerator />} />
            <Route path="/randomness/lorem-ipsum" element={<LoremIpsumGenerator />} />
            
            {/* Files Tools */}
            <Route path="/files/base64-encode" element={<Base64Encoder />} />
            <Route path="/files/sha256" element={<SHA256Generator />} />
            <Route path="/files/compare-files" element={<FileCompare />} />
            <Route path="/files/file-hash" element={<FileHashGenerator />} />
            <Route path="/files/md5" element={<MD5Generator />} />
            
            {/* Programming Tools */}
            <Route path="/programming/json-formatter" element={<JSONFormatter />} />
            <Route path="/programming/url-encode" element={<URLEncoder />} />
            <Route path="/programming/url-decode" element={<URLDecoder />} />
            <Route path="/programming/beautifier" element={<CodeBeautifier />} />
            
            {/* Video Tools */}
            <Route path="/video/screen-recorder" element={<ScreenRecorder />} />
            
          </Route>
        </Routes>
      </HashRouter>
    </ThemeProvider>
  );
}

export default App;