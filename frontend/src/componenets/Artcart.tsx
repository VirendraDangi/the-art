// import { useState } from "react";
// import { Heart, ShoppingCart } from "lucide-react";


// export interface ArtPiece {
//   id: number;
//   title: string;
//   artist: string;
//   price: number;
//   category: string;
//   style: string;
//   image: string;
// }

// interface ArtCardProps {
//   art: ArtPiece;
//   onAddToCart: (art: ArtPiece) => void;
// }

// const ArtCard = ({ art, onAddToCart }: ArtCardProps) => {
//   const [isLiked, setIsLiked] = useState(false);

//   return (
//     <article className="group bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
//       <div className="relative aspect-[4/5] overflow-hidden bg-muted">
//         <img
//           src={art.image}
//           alt={`${art.title} by ${art.artist}`}
//           className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
//         />
//         <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
//         <button
//           onClick={() => setIsLiked(!isLiked)}
//           className="absolute top-4 right-4 p-3 bg-card/90 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110"
//           aria-label={isLiked ? "Unlike" : "Like"}
//         >
//           <Heart
//             className={`h-5 w-5 transition-colors duration-300 ${
//               isLiked ? "fill-accent text-accent" : "text-foreground"
//             }`}
//           />
//         </button>

//         <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
//           <button
//             onClick={() => onAddToCart(art)}
//             className="w-full bg-primary text-primary-foreground py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-primary/90 transition-all duration-300 hover:scale-105"
//           >
//             <ShoppingCart className="h-5 w-5" />
//             Add to Cart
//           </button>
//         </div>
//       </div>

//       <div className="p-6">
//         <h3 className="text-xl font-bold mb-2 text-foreground">{art.title}</h3>
//         <p className="text-muted-foreground mb-3">{art.artist}</p>
//         <div className="flex items-center justify-between">
//           <span className="text-2xl font-bold text-primary">${art.price.toLocaleString()}</span>
//           <div className="flex gap-2">
//             <span className="px-3 py-1 bg-secondary text-secondary-foreground text-xs rounded-full">
//               {art.category}
//             </span>
//             <span className="px-3 py-1 bg-muted text-muted-foreground text-xs rounded-full">
//               {art.style}
//             </span>
//           </div>
//         </div>
//       </div>
//     </article>
//   );
// };

// export default ArtCard;