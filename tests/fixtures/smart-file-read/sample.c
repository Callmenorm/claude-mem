#include <stdio.h>
#include <stdlib.h>

typedef struct Point {
  int x;
  int y;
} Point;

typedef int Counter;

int add(int a, int b) {
  return a + b;
}

void print_point(Point p) {
  printf("(%d, %d)\n", p.x, p.y);
}
