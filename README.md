# Service Image Generator

A web application that allows you to upload a square logo and preview it on multiple background images. You can then download any logo + background combination as a PNG file.

## Features

- **Multiple Upload Methods**: 
  - Click to browse and upload
  - Drag and drop images
  - Paste images from clipboard (Ctrl+V / Cmd+V)
  
- **Customization**:
  - Adjustable logo size (20% - 80%)
  - Logo positioning options (center, corners)
  
- **12 Background Options**:
  - Blue (dark & light)
  - Green (dark & light)
  - Orange (dark & light)
  - Purple (dark & light)
  - Red (dark & light)
  - Yellow (dark & light)

- **Download**: Download any logo + background combination as a high-quality PNG (800x800px)

## Usage

1. Open `index.html` in a web browser
2. Upload your logo using any of the three methods:
   - Click the upload area
   - Drag and drop an image file
   - Paste an image (Ctrl+V / Cmd+V)
3. Adjust the logo size and position using the controls
4. Click "Download PNG" on any preview to save that combination

## Technical Details

- Pure HTML, CSS, and JavaScript (no dependencies)
- Uses HTML5 Canvas API for image compositing
- Responsive design that works on desktop and mobile

## Browser Compatibility

Works in all modern browsers that support:
- HTML5 Canvas
- File API
- Clipboard API

## License

MIT

