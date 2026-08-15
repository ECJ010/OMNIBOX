from PIL import Image, ImageDraw, ImageFilter
import numpy as np

# Load original image
img = Image.open('public/image.png').convert('RGBA')
width, height = img.size

# Create high-res mask for the glass slab area
mask = Image.new('L', (width, height), 0)
draw = ImageDraw.Draw(mask)

# Polygon points wrapping the 3D tilted glass slab
# Top-Left, Top-Right, Bottom-Right, Bottom-Left of the glass slab
poly_points = [
    (int(width * 0.08), int(height * 0.22)),  # Top-Left corner of glass slab
    (int(width * 0.82), int(height * 0.14)),  # Top-Right corner of glass slab
    (int(width * 0.91), int(height * 0.77)),  # Bottom-Right corner of glass slab
    (int(width * 0.17), int(height * 0.86)),  # Bottom-Left corner of glass slab
]

draw.polygon(poly_points, fill=255)

# Slightly blur mask for smooth antialiased edges
mask = mask.filter(ImageFilter.GaussianBlur(radius=4))

# Apply mask to image
img.putalpha(mask)

# Save high-res clean transparent PNG
img.save('public/connector_transparent.png')
print('Enhanced smooth connector_transparent.png saved successfully')
