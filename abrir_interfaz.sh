#!/bin/bash

# Script para abrir la interfaz correctamente

echo "🚀 Iniciando aplicación..."
echo ""

# Verificar si el servidor está corriendo
if ! pgrep -f "node server.js" > /dev/null; then
    echo "📦 Iniciando servidor..."
    node server.js &
    SERVER_PID=$!
    echo "   Servidor PID: $SERVER_PID"
    sleep 2
else
    echo "✅ Servidor ya está corriendo"
fi

# Verificar que el servidor responde
if curl -s http://localhost:3000 > /dev/null; then
    echo "✅ Servidor respondiendo en http://localhost:3000"
    echo ""
    echo "🌐 Abriendo navegador..."

    # Intentar abrir en el navegador predeterminado
    if command -v xdg-open > /dev/null; then
        xdg-open http://localhost:3000
    elif command -v gnome-open > /dev/null; then
        gnome-open http://localhost:3000
    elif command -v firefox > /dev/null; then
        firefox http://localhost:3000 &
    elif command -v google-chrome > /dev/null; then
        google-chrome http://localhost:3000 &
    elif command -v chromium-browser > /dev/null; then
        chromium-browser http://localhost:3000 &
    else
        echo ""
        echo "⚠️  No se pudo abrir el navegador automáticamente"
        echo "   Por favor, abre manualmente:"
        echo ""
        echo "   🔗 http://localhost:3000"
        echo ""
    fi

    echo ""
    echo "="
    echo "✅ APLICACIÓN LISTA"
    echo "="
    echo ""
    echo "📍 URL: http://localhost:3000"
    echo ""
    echo "⚠️  IMPORTANTE:"
    echo "   NO abras el archivo index.html directamente"
    echo "   Debes acceder a través de http://localhost:3000"
    echo ""
    echo "💡 Para detener el servidor:"
    echo "   Ctrl+C o ejecuta: pkill -f 'node server.js'"
    echo ""
else
    echo "❌ Error: El servidor no responde"
    exit 1
fi
