import { useState, useRef, useEffect } from "react"
import ShowError from "./error"
import "./christmasProducts.css"

const discountAdjust=(price,discount)=>{
    const Dis=price*discount/100
    return price-Dis
}
const truncateText=(text,characters)=>{
    if(!text){
        return "";
    }
    return text.length>characters?text.slice(0,characters)+"...":text;
}
function ShowProduct({product, onClickProduct}){
    const [indexImg, setIndexImg] = useState(0)
    const [touchStart, setTouchStart] = useState(null)
    const [swiping,setSwiping] = useState(false)
    const [fade, setFade] = useState(true)
    const images=product.images
    const image=images[indexImg].url
    const getTotalStock = (product) => {
        if (product.variants && product.variants.length > 0) {
            return product.variants.reduce((acc, v) => acc + v.stock, 0)
        }
        return product.stock ?? 0
    }
    const totalStock = getTotalStock(product)
    const getDisplayPrice = (product) => {
        if (product.variants && product.variants.length > 0) {
            return Math.min(...product.variants.map(v => v.price))
        }
        return product.price ?? 0
    }
    const basePrice = getDisplayPrice(product)
    const changeImage = (ind) => {
        if (ind === indexImg) return
        setFade(false);
        setTimeout(() => {
            setIndexImg(ind)
            setFade(true)
        }, 150)
    }
    const handleTouchStart = (e) => {
        setTouchStart(e.touches[0].clientX)
    }
    const handleTouchEnd = (e) => {
        if (touchStart === null) return
        const touchEnd = e.changedTouches[0].clientX
        const distance = touchStart - touchEnd
        if (Math.abs(distance) >= 50) {
            setSwiping(true)
        }
        if (Math.abs(distance) < 50) {
            setTouchStart(null)
            return
        }
        if (distance > 0) {
            changeImage(
                indexImg === images.length - 1 
                ? 0 
                : indexImg + 1
            )
        } else {
            changeImage(
                indexImg === 0 
                ? images.length - 1 
                : indexImg - 1
            )
        }
        setTouchStart(null)
    }
    const discount = product.discount
    return(
        <div className="christmas-product">
            <div 
                className="christmas-image-container"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                onMouseLeave={()=>changeImage(0)}
                onClick={()=>{
                    if(!swiping){
                        onClickProduct(product._id)
                    }
                    setSwiping(false)
                }}
            >
                <div className="christmas-image-cont">
                    <img className={`christmas-image ${fade ? "show" : "hide"}`} src={image} alt={product.name}/>
                    {discount>0&&(<p className="christmas-discount">Dsto: {discount}%</p>)}
                    {totalStock > 0 && totalStock < 10 &&(<p className="christmas-low-stock">Solo quedan {totalStock}.</p>)}
                    {totalStock===0&&(<p className="christmas-not-stock">Agotado</p>)}
                </div>
                <div className="christmas-bubbles">
                    {images.map((imgs,bub)=>{
                        return(
                            <div key={imgs.url}
                                onClick={()=>changeImage(bub)}
                                onMouseEnter={()=>changeImage(bub)}
                                className={`christmas-bubble ${(bub===indexImg)?"active":""}`}>
                            </div>
                        )
                    })}
                </div>
            </div>
            <div className="christmas-vertical"></div>
            <div className="christmas-info">
                <div className="christmas-decoration">
                    <span>✦</span>
                    <span>Especial navideño</span>
                    <span>✦</span>
                </div>
                <h2>{truncateText(product.name, 15)}</h2>
                <div className="christmas-prices">
                    {discount>0&&<p className="christmas-price-old">S/{basePrice.toFixed(2)}</p>}
                    <p className="christmas-price-new">S/{discountAdjust(basePrice, discount).toFixed(2)}</p>
                </div>
                <button onClick={()=>{
                    if(!swiping){
                        onClickProduct(product._id)
                    }
                    setSwiping(false)
                }}>
                    <i class="bi bi-gift"> comprar</i>
                </button>
                <div className="christmas-decoration-bottom">
                    <i class="bi bi-snow"></i> ✧ <i class="bi bi-snow"></i> ✧ <i class="bi bi-snow"></i>
                </div>
            </div>
        </div>
    )
}
function ShowChristmasProducts({products, loading, error, onClickProduct}) {
    const carouselRef = useRef(null)
    const [scrollProgress, setScrollProgress] = useState(0)
    const [canScrollLeft, setCanScrollLeft] = useState(false)
    const [canScrollRight, setCanScrollRight] = useState(false)
    const updateControls = () => {
        const carousel = carouselRef.current
        if (!carousel) return
        const maxScroll = carousel.scrollWidth - carousel.clientWidth
        setCanScrollLeft(carousel.scrollLeft > 1)
        setCanScrollRight(carousel.scrollLeft + carousel.clientWidth < carousel.scrollWidth - 1)
        const progress = maxScroll > 0 ? (carousel.scrollLeft / maxScroll) * 100 : 100
        setScrollProgress(progress)
    }
    useEffect(() => {
        const carousel = carouselRef.current
        if (!carousel) return
        updateControls()
        carousel.addEventListener("scroll", updateControls)
        window.addEventListener("resize", updateControls)
        return () => {
            carousel.removeEventListener("scroll", updateControls)
            window.removeEventListener("resize", updateControls)
        }
    }, [products])
    const scrollLeft = () => {
        const carousel = carouselRef.current
        if (!carousel) return
        carousel.scrollBy({
            left: -carousel.clientWidth / 2,
            behavior: "smooth"
        })
    }
    const scrollRight = () => {
        const carousel = carouselRef.current
        if (!carousel) return
        carousel.scrollBy({
            left: carousel.clientWidth / 2,
            behavior: "smooth"
        })
    }
    const scrollStart = () => {
        carouselRef.current?.scrollTo({
            left: 0,
            behavior: "smooth"
        })
    }
    const scrollEnd = () => {
        const carousel = carouselRef.current
        if (!carousel) return
        carousel.scrollTo({
            left: carousel.scrollWidth,
            behavior: "smooth"
        })
    }
    if (loading) {
        return <ShowError error={"Cargando.."}/>
    }
    if (error) {
        return <ShowError error={error}/>
    }
    return (
        <div className="christmas-carousel">
            <div className="christmas-controls">
                <button
                    onClick={scrollStart}
                    disabled={!canScrollLeft}
                    aria-label="Ir al principio"
                    title="Ir al principio"
                >
                    <i className="bi bi-chevron-bar-left"></i>
                </button>
                <button
                    onClick={scrollLeft}
                    disabled={!canScrollLeft}
                    aria-label="Productos anteriores"
                    title="Anterior"
                >
                    <i className="bi bi-chevron-left"></i>
                </button>
                <button
                    onClick={scrollRight}
                    disabled={!canScrollRight}
                    aria-label="Productos siguientes"
                    title="Siguiente"
                >
                    <i className="bi bi-chevron-right"></i>
                </button>
                <button
                    onClick={scrollEnd}
                    disabled={!canScrollRight}
                    aria-label="Ir al final"
                    title="Ir al final"
                >
                    <i className="bi bi-chevron-bar-right"></i>
                </button>
            </div>
            <div className="christmas-products-container" ref={carouselRef}>
                {products.map((product) => (
                    <ShowProduct
                        key={product._id}
                        product={product}
                        onClickProduct={onClickProduct}
                    />
                ))}
            </div>
            <div className="christmas-progress">
                <div className="christmas-progress-fill" style={{ width: `${scrollProgress}%` }}></div>
            </div>
        </div>
    )
}
export default ShowChristmasProducts