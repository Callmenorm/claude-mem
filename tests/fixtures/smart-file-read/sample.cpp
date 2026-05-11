#include <string>
#include <vector>

namespace geom {

struct Vec2 {
  double x;
  double y;
};

class Shape {
public:
  Shape(std::string name) : name_(name) {}
  virtual double area() const = 0;
  std::string name() const { return name_; }

private:
  std::string name_;
};

class Circle : public Shape {
public:
  Circle(double r) : Shape("circle"), radius_(r) {}
  double area() const override;

private:
  double radius_;
};

double Circle::area() const {
  return 3.14159 * radius_ * radius_;
}

}  // namespace geom
