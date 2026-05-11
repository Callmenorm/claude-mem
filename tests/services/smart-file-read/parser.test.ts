import { describe, it, expect } from 'bun:test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseFile, type CodeSymbol } from '../../../src/services/smart-file-read/parser.js';

const FIXTURES_DIR = join(import.meta.dir, '..', '..', 'fixtures', 'smart-file-read');

function parseFixture(name: string) {
  const path = join(FIXTURES_DIR, name);
  const content = readFileSync(path, 'utf-8');
  return parseFile(content, path);
}

function collectNames(symbols: CodeSymbol[]): string[] {
  const names: string[] = [];
  const visit = (syms: CodeSymbol[]) => {
    for (const s of syms) {
      names.push(s.name);
      if (s.children?.length) visit(s.children);
    }
  };
  visit(symbols);
  return names;
}

describe('parseFile — TypeScript (control)', () => {
  it('extracts function, class, and interface symbols from a .ts file', () => {
    const result = parseFixture('sample.ts');

    expect(result.language).toBe('typescript');
    expect(result.symbols.length).toBeGreaterThan(0);

    const names = collectNames(result.symbols);
    expect(names).toContain('UserService');
    expect(names).toContain('greet');
    expect(names).toContain('User');
    expect(names).toContain('load');
  });
});

describe('parseFile — Elixir', () => {
  it('extracts defmodule, def, defp, and defmacro symbols from a .ex file', () => {
    const result = parseFixture('sample.ex');

    expect(result.language).toBe('elixir');
    expect(result.symbols.length).toBeGreaterThan(0);

    const names = collectNames(result.symbols);
    expect(names).toContain('Sample');
    expect(names).toContain('greet');
    expect(names).toContain('internal_helper');
    expect(names).toContain('with_log');
    expect(names).toContain('Greetable');
  });
});

describe('parseFile — C', () => {
  it('extracts function, struct, and typedef symbols from a .c file', () => {
    const result = parseFixture('sample.c');

    expect(result.language).toBe('c');
    expect(result.symbols.length).toBeGreaterThan(0);

    const names = collectNames(result.symbols);
    expect(names).toContain('add');
    expect(names).toContain('print_point');
    expect(names).toContain('Point');
    expect(names).toContain('Counter');
  });
});

describe('parseFile — C++', () => {
  it('extracts class, struct, and namespace symbols from a .cpp file', () => {
    const result = parseFixture('sample.cpp');

    expect(result.language).toBe('cpp');
    expect(result.symbols.length).toBeGreaterThan(0);

    const names = collectNames(result.symbols);
    expect(names).toContain('Vec2');
    expect(names).toContain('Shape');
    expect(names).toContain('Circle');
    expect(names).toContain('geom');
  });
});
