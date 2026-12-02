import { useEffect, useRef } from "react"
import "./SantaAnimation.css"

function Reindeer({ x }) {
    return (
        <g transform={`translate(${x}, 65)`} className="santa-reindeer">
            <path
                d="M -8 -13 L -13 -23 M -13 -23 L -19 -28 M -13 -23 L -8 -30"
                fill="none"
                stroke="#8b572a"
                strokeWidth="2.5"
                strokeLinecap="round"
            />
            <path
                d="M 5 -12 Q 14 -20 17 -12 L 10 -7"
                fill="#a96b35"
            />
            <ellipse cx="0" cy="-7" rx="12" ry="10" fill="#a96b35" />
            <ellipse cx="10" cy="-4" rx="5" ry="4" fill="#d99a60" />
            <circle cx="14" cy="-5" r="2" fill="#542d20" />
            <circle cx="5" cy="-10" r="1.5" fill="#23170f" />
            <ellipse
                cx="-14"
                cy="9"
                rx="19"
                ry="10"
                fill="#9b5c2c"
            />
            <path
                d="M -2 1 Q 4 -5 9 0 L 5 7"
                fill="#a96b35"
            />
            <path
                d="M -31 7 Q -39 2 -39 8"
                fill="none"
                stroke="#75401f"
                strokeWidth="3"
                strokeLinecap="round"
            />
            <g className="reindeer-legs">
                <path
                    d="M -24 14 L -27 27 M -9 16 L -5 27"
                    stroke="#75401f"
                    strokeWidth="3"
                    strokeLinecap="round"
                />
            </g>
            <g className="reindeer-legs reindeer-legs-delayed">
                <path
                    d="M -19 15 L -16 27 M 0 14 L 3 27"
                    stroke="#75401f"
                    strokeWidth="3"
                    strokeLinecap="round"
                />
            </g>
        </g>
    )
}

function SantaAnimation() {
    const groupRef = useRef(null)
    useEffect(() => {
        const element = groupRef.current
        if (!element) return
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
        if (reducedMotion.matches) return
        let animationFrame
        let startTime = null
        const amplitude = 8
        const frequency = (2 * Math.PI) / 3
        const animate = (timestamp) => {
            if (startTime === null) {
                startTime = timestamp
            }
            const elapsed = (timestamp - startTime) / 1000
            element.querySelectorAll("[data-float]").forEach((character) => {
                const phase = Number(character.dataset.phase || 0)
                const y = amplitude * Math.sin(frequency * elapsed + phase)
                character.style.transform = `translateY(${y}px)`
            })
            animationFrame = requestAnimationFrame(animate)
        }
        animationFrame = requestAnimationFrame(animate)
        return () => {
            cancelAnimationFrame(animationFrame)
        }
    }, [])
    return (
        <div className="santa-animation">
            <svg
                className="santa-illustration"
                viewBox="0 0 540 150"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="Santa Claus volando en su trineo tirado por tres renos"
            >
                <g ref={groupRef}>
                    <path
                        d="M 165 72 Q 185 55 210 65
                           M 165 75 Q 250 40 305 65
                           M 165 78 Q 340 42 400 65"
                        fill="none"
                        stroke="#d9a441"
                        strokeWidth="2"
                        strokeDasharray="4 3"
                    />
                    <g data-float data-phase="0">
                        <Reindeer x={215} />
                    </g>
                    <g data-float data-phase="2.1">
                        <Reindeer x={310} />
                    </g>
                    <g data-float data-phase="4.2">
                        <Reindeer x={405} />
                    </g>
                    <g data-float data-phase="1.2">
                        <g className="santa-sleigh">
                            <path
                                d="M 55 103 Q 95 119 158 105
                                   Q 171 102 177 95"
                                fill="none"
                                stroke="#e0b44e"
                                strokeWidth="6"
                                strokeLinecap="round"
                            />
                            <path
                                d="M 65 93 Q 105 103 165 91
                                   L 155 106 L 85 108 Z"
                                fill="#a52727"
                                stroke="#6d1717"
                                strokeWidth="2"
                            />
                            <path
                                d="M 90 99 L 145 98"
                                stroke="#f4d77c"
                                strokeWidth="3"
                                strokeLinecap="round"
                            />
                            <path
                                d="M 158 92 Q 179 88 180 78"
                                fill="none"
                                stroke="#e0b44e"
                                strokeWidth="5"
                                strokeLinecap="round"
                            />
                            <rect x="78" y="70" width="25" height="23" rx="3" fill="#247c45" />
                            <rect x="87" y="70" width="6" height="23" fill="#f5d46d" />
                            <path d="M 90 70 Q 78 59 84 57 Q 90 55 90 70" fill="#f5d46d" />
                            <path d="M 90 70 Q 102 59 96 57 Q 90 55 90 70" fill="#f5d46d" />
                            <rect x="111" y="78" width="27" height="16" rx="2" fill="#285da1" />
                            <rect x="121" y="78" width="6" height="16" fill="#f2d16d" />
                        </g>
                        <g className="santa-character">
                        <path
                            d="M 43 86 Q 34 72 48 62
                               Q 64 55 78 67
                               L 85 91 L 49 95 Z"
                            fill="#c62828"
                            stroke="#8c1717"
                            strokeWidth="2"
                        />
                        <path
                            d="M 43 81 Q 61 85 81 79"
                            stroke="#30251c"
                            strokeWidth="5"
                        />
                        <rect x="58" y="78" width="9" height="8" rx="1" fill="#e4bd54" />
                        <circle cx="58" cy="48" r="17" fill="#f1bd91" />
                        <path
                            d="M 43 53 Q 37 64 48 72
                               Q 56 84 65 70
                               Q 80 64 73 52
                               Q 65 62 58 60
                               Q 49 62 43 53"
                            fill="#f7f3e9"
                        />
                        <circle cx="64" cy="46" r="2" fill="#30251c" />
                        <circle cx="74" cy="51" r="3" fill="#e99c79" />
                        <path
                            d="M 42 38 Q 45 13 70 20
                               Q 78 24 80 37
                               Q 60 31 42 38"
                            fill="#c62828"
                        />
                        <path
                            d="M 40 37 Q 60 30 81 38"
                            stroke="#f7f3e9"
                            strokeWidth="7"
                            strokeLinecap="round"
                        />
                        <circle cx="71" cy="19" r="6" fill="#f7f3e9" />
                        <path
                            d="M 43 67 Q 27 68 24 83"
                            fill="none"
                            stroke="#c62828"
                            strokeWidth="9"
                            strokeLinecap="round"
                        />
                        <circle cx="24" cy="84" r="5" fill="#f7f3e9" />
                    </g>
                    </g>
                </g>
            </svg>
        </div>
    )
}
export default SantaAnimation