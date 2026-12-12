import React from 'react';
import { ArrowRight } from 'lucide-react';
import Illustration, { type IllustrationName } from './illustrations/Illustration';

interface CourseCardProps {
    title: string;
    price: string;
    description: string;
    illustration: IllustrationName;
    isEven: boolean;
}

const CourseCard: React.FC<CourseCardProps> = ({ title, price, description, illustration, isEven }) => {
    return (
        <article className={`group h-full border-outline-variant/30 md:border-r md:border-b p-6 md:p-8 transition-all duration-500 hover:bg-primary/5 md:hover:-translate-y-1 md:hover:shadow-xl md:hover:shadow-primary/10 flex flex-col justify-between ${isEven ? 'bg-surface-container-low' : 'bg-surface-container-lowest'}`}>
            <div>
                <div className="aspect-[4/3] overflow-hidden mb-6 relative">
                    <Illustration name={illustration} decorative className="transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute top-0 right-0 bg-primary text-on-primary px-4 py-2 font-bold text-lg transition-colors duration-500 group-hover:bg-secondary">
                        {price}
                    </div>
                </div>
                <h3 className="text-h3 text-on-surface mb-3">{title}</h3>
                <p className="text-on-surface-variant mb-6 line-clamp-3 leading-relaxed">{description}</p>
            </div>
            <div className="flex justify-between items-center">
                <button className="border-2 border-primary text-primary px-6 py-3 font-bold text-sm hover:bg-primary hover:text-on-primary transition-all duration-300">
                    Ver detalles
                </button>
                <ArrowRight aria-hidden="true" className="h-5 w-5 text-primary group-hover:translate-x-2 transition-transform duration-300" />
            </div>
        </article>
    );
};

export default CourseCard;