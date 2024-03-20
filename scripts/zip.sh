#!/bin/bash

rm -rf .vitepress/dist.zip
rm -rf .vitepress/dist/*
npm run build

cp -r extension-releases .vitepress/dist/
cd .vitepress/
zip -qr dist.zip dist
cd ..
