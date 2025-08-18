import Navbar from "./Navbar";
import TShirtDetail from "./TShirtDetail";
function ProductDetailPage(){
    return(
        <div className="">
            <Navbar/>
            <hr className=" ml-[55px] mr-[55px] mt-[10px]  border-t border-black/10" />
            <TShirtDetail/>
        </div>
    )
}
export default ProductDetailPage