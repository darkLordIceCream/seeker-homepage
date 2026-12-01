#!/bin/bash
set -e

echo "=== Harness Initialization ==="

echo "=== pnpm install ==="
pnpm install

echo "=== pnpm run type-check ==="
pnpm run type-check

echo "=== pnpm run lint ==="
pnpm run lint

echo "=== pnpm run build ==="
pnpm run build

echo "=== Verification Complete ==="
echo ""
echo "Next steps:"
echo "1. Read AGENTS.md (项目地图与工程约束)"
echo "2. 读 progress.md 末尾几条，了解在飞工作与用户裁决"
echo "3. 编码任务先走 investigate playbook；视觉/交互改动交付前走 visual-parity"
echo "4. Re-run verification before claiming done"
