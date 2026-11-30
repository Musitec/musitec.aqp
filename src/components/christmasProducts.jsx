import { useState } from "react"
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
    const [fade, setFade] = useState(true)
    const images=product.images
    const image=images[indexImg].url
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
    return(
        <div className="christmas-product">
            <div className="christmas-image-container">
                <div className="christmas-image-cont">
                    <img className={`christmas-image ${fade ? "show" : "hide"}`} src={image} alt={product.name}/>
                    <p className="christmas-discount">Dsto: 5%</p>
                    <p className="christmas-low-stock">Solo quedan 10</p>
                    <p className="christmas-not-stock">Agotado</p>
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
            <div className="christmas-info">
                <h2>{truncateText(product.name,20)}</h2>
                <div className="product-prices">
                    {product.discount>0&&<p className="product-price-old">S/{basePrice.toFixed(2)}</p>}
                    <p className="product-price-new">S/{discountAdjust(basePrice,product.discount).toFixed(2)}</p>
                </div>
                {product.description?.trim()&&<p>{truncateText(product.description, 30)}</p>}
                <button onClick={()=>onClickProduct(product._id)}>Comprar</button>
            </div>
        </div>
    )
}
function ShowChristmasProducts({products, loading, error, onClickProduct}){
    if(loading){
        return(
            <ShowError error={"Cargando.."}/>
        )
    }
    if(error){
        return(
            <ShowError error={error}/>
        )
    }
    return(
        <div>
            {products.map((product)=>{
                return(
                    <ShowProduct key={product._id} product={product} onClickProduct={onClickProduct}/>
                )
            })}
        </div>
    )
}
export default ShowChristmasProducts