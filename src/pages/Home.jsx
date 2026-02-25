import HeroCarousel from "../components/HeroCarousel";
import TopCategories from "../components/TopCategories";
import PromoSection from "../components/PromoSection";
import GlassesShapes from "../components/GlassesShapes";
import TrendingCarousel from "../components/TrendingCarousel";
import ProductCarousel from "../components/ProductCarousel";            
const Home=() => {
    return (
        <>
        <HeroCarousel />
        <TopCategories />
        <PromoSection />
        <GlassesShapes />
        <TrendingCarousel />
        <ProductCarousel/>
        </>
    );
}
    
export default Home;