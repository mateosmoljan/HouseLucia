"use client";
import { PropertyGalleryLib } from "@/lib/property_gallery";
import Image from "next/image";
import { motion } from "framer-motion";
import { blurProps, useMedia } from "@/components/cms/MediaProvider";

type Props = {
  handleImageClick: (index: number) => void;
};

function PhotogalleriesImages({ handleImageClick }: Props) {
  const fadeIn = {
    initial: {
      opacity: 0,
      y: 100,
    },
    animate: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.1 * index,
      },
    }),
  };

  const images = useMedia("villa") ?? PropertyGalleryLib.images;

  return (
    <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {images.slice(0, 8).map((image, index) => (
        <motion.div
          key={index}
          className="relative aspect-[3/2] w-full overflow-hidden rounded-md"
          variants={fadeIn}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          custom={index}
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            {...blurProps(image.src)}
            className="cursor-pointer object-cover hover:opacity-90"
            onClick={() => handleImageClick(index)}
          />
        </motion.div>
      ))}
    </div>
  );
}

export default PhotogalleriesImages;
