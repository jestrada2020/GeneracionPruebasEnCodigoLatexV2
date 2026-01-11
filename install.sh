#!/bin/bash

echo "============================================"
echo "📝 Instalador - Generador de Exámenes LaTeX"
echo "============================================"
echo ""

# Check Node.js
echo "🔍 Verificando Node.js..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js no está instalado"
    echo "   Instala Node.js desde: https://nodejs.org/"
    exit 1
fi
echo "✅ Node.js $(node --version) encontrado"

# Check npm
if ! command -v npm &> /dev/null; then
    echo "❌ npm no está instalado"
    exit 1
fi
echo "✅ npm $(npm --version) encontrado"

# Check pdflatex
echo ""
echo "🔍 Verificando pdflatex..."
if ! command -v pdflatex &> /dev/null; then
    echo "⚠️  pdflatex no está instalado"
    echo ""
    echo "Para compilar PDF necesitas instalar LaTeX:"
    echo "  Ubuntu/Debian: sudo apt-get install texlive-full"
    echo "  Fedora: sudo dnf install texlive-scheme-full"
    echo "  Arch: sudo pacman -S texlive-most"
    echo ""
    echo "¿Continuar sin LaTeX? (solo podrás descargar .tex) [s/N]"
    read -r response
    if [[ ! "$response" =~ ^[Ss]$ ]]; then
        exit 1
    fi
else
    echo "✅ pdflatex encontrado"
fi

# Install npm dependencies
echo ""
echo "📦 Instalando dependencias..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Error instalando dependencias"
    exit 1
fi

echo ""
echo "✅ Instalación completada"
echo ""
echo "============================================"
echo "🚀 Para iniciar la aplicación:"
echo "   npm start"
echo ""
echo "   Luego abre: http://localhost:3000/index.html"
echo "============================================"
