#!/bin/bash

set -e

echo "🚀 Building executables..."
echo ""

echo "🪟 Building for Windows (x64)..."
pkg cli.js --targets node18-win-x64 --output /app/dist/md-to-html-win-x64.exe

echo ""
echo "🐧 Building for Linux (x64)..."
pkg cli.js --targets node18-linux-x64 --output /app/dist/md-to-html-linux-x64

echo ""
echo "📦 Building AppImage..."

APPDIR=/app/dist/md-to-html.AppDir
rm -rf "$APPDIR"
mkdir -p "$APPDIR/usr/bin"
mkdir -p "$APPDIR/usr/share/applications"
mkdir -p "$APPDIR/usr/share/icons/hicolor/256x256/apps"

# Copy application files
cp -r *.js "$APPDIR/usr/bin/"
cp -r node_modules "$APPDIR/usr/bin/"
cp default_styles.css "$APPDIR/usr/bin/" 2>/dev/null || true
cp -r examples "$APPDIR/usr/bin/" 2>/dev/null || true

# Create wrapper script
cat > "$APPDIR/usr/bin/md-to-html" << 'EOF'
#!/bin/bash
SCRIPT_DIR="$(dirname "$(readlink -f "$0")")"
exec node "$SCRIPT_DIR/cli.js" "$@"
EOF
chmod +x "$APPDIR/usr/bin/md-to-html"

# Create AppRun
cat > "$APPDIR/AppRun" << 'EOF'
#!/bin/bash
APPDIR="$(dirname "$(readlink -f "$0")")"
exec "$APPDIR/usr/bin/md-to-html" "$@"
EOF
chmod +x "$APPDIR/AppRun"

# Create desktop file
cat > "$APPDIR/md-to-html.desktop" << 'EOF'
[Desktop Entry]
Name=MD to HTML Converter
Exec=md-to-html
Icon=md-to-html
Type=Application
Categories=Utility;
Terminal=true
EOF

# Create icon
cat > "$APPDIR/md-to-html.svg" << 'EOF'
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">
  <rect width="256" height="256" fill="#3498db"/>
  <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="white" font-size="120" font-family="Arial">MD</text>
</svg>
EOF

cp "$APPDIR/md-to-html.svg" "$APPDIR/usr/share/icons/hicolor/256x256/apps/"

# Download and use appimagetool
wget -q -O /tmp/appimagetool https://github.com/AppImage/AppImageKit/releases/download/continuous/appimagetool-x86_64.AppImage
chmod +x /tmp/appimagetool
cd /tmp
./appimagetool --appimage-extract >/dev/null
cd /app

ARCH=x86_64 /tmp/squashfs-root/AppRun "$APPDIR" /app/dist/md-to-html-x86_64.AppImage

echo ""
echo "✅ Build complete!"
echo ""
echo "📁 Built files:"
ls -lh /app/dist/ | grep -E '\.(exe|AppImage)$|md-to-html-linux'
echo ""
echo "🎉 Done!"
