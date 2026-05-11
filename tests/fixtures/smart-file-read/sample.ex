defmodule Sample do
  @moduledoc "Sample module for smart-file-read parser tests."

  @greeting "hello"

  def greet(name) do
    "#{@greeting}, #{name}"
  end

  defp internal_helper(value) do
    value * 2
  end

  defmacro with_log(expr) do
    quote do
      IO.puts("evaluating")
      unquote(expr)
    end
  end
end

defprotocol Greetable do
  def greet(thing)
end
