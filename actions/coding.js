"use client";

import { useState, useEffect } from "react";

const questions = [
  {
    question: `let a = [1,2,3];
a.push(4);
console.log(a);`,
    options: ["[1,2,3]", "[1,2,3,4]", "[4,1,2,3]", "Error"],
    answer: "[1,2,3,4]",
  },
  {
    question: `let a = [1,2,3];
a.pop();
console.log(a);`,
    options: ["[1,2,3]", "[1,2]", "[2,3]", "Error"],
    answer: "[1,2]",
  },
  {
    question: `let x = 10;
if(x > 5){
 console.log("Yes");
}else{
 console.log("No");
}`,
    options: ["Yes", "No", "Error", "Nothing"],
    answer: "Yes",
  },
  {
    question: `for(let i=0; i<3; i++){
 console.log(i);
}`,
    options: ["0 1 2", "1 2 3", "0 1 2 3", "Error"],
    answer: "0 1 2",
  },
  {
    question: `function add(a,b){
 return a+b;
}
console.log(add(2,3));`,
    options: ["5", "23", "Error", "undefined"],
    answer: "5",
  },
  { question: "let x=5; if(x==='5') console.log('Equal'); else console.log('No');", options: ["Equal", "No", "Error", "Nothing"], answer: "No" },
  { question: "for(let i=1;i<=3;i++){console.log(i*i)}", options: ["1 4 9", "1 2 3", "2 4 6", "Error"], answer: "1 4 9" },
  { question: "Factorial of 4?", options: ["24", "12", "16", "20"], answer: "24" },
  { question: "Prime number?", options: ["4", "6", "7", "9"], answer: "7" },
  { question: "typeof null?", options: ["object", "null", "undefined", "string"], answer: "object" },
  { question: "2 + '2' ?", options: ["4", "22", "NaN", "Error"], answer: "22" },
  { question: "'5' - 2 ?", options: ["3", "52", "NaN", "Error"], answer: "3" },

  { question: "print(2 + 3)", options: ["5", "23", "Error", "None"], answer: "5" },
  { question: "print('2' + '3')", options: ["5", "23", "Error", "None"], answer: "23" },
  { question: "print(type(10))", options: ["int", "str", "float", "bool"], answer: "int" },
  { question: "print(type('Hello'))", options: ["str", "int", "list", "tuple"], answer: "str" },

  // ---------- LISTS ----------
  { question: "a=[1,2,3]; a.append(4); print(a)", options: ["[1,2,3]", "[1,2,3,4]", "[4,1,2,3]", "Error"], answer: "[1,2,3,4]" },
  { question: "a=[1,2,3]; a.pop(); print(a)", options: ["[1,2]", "[1,2,3]", "[2,3]", "Error"], answer: "[1,2]" },
  { question: "a=[1,2,3]; print(len(a))", options: ["2", "3", "4", "Error"], answer: "3" },
  { question: "a=[1,2]; a.insert(0,0); print(a)", options: ["[0,1,2]", "[1,2,0]", "[2,1,0]", "Error"], answer: "[0,1,2]" },

  // ---------- IF ELSE ----------
  { question: "x=10\nif x>5:\n print('Yes')", options: ["Yes", "No", "Error", "Nothing"], answer: "Yes" },
  { question: "x=3\nif x>5:\n print('A')\nelse:\n print('B')", options: ["A", "B", "Error", "Nothing"], answer: "B" },
  { question: "x=5\nif x==5:\n print('Equal')", options: ["Equal", "No", "Error", "Nothing"], answer: "Equal" },

  // ---------- LOOPS ----------
  { question: "for i in range(3): print(i)", options: ["0 1 2", "1 2 3", "0 1 2 3", "Error"], answer: "0 1 2" },
  { question: "for i in range(1,4): print(i)", options: ["1 2 3", "0 1 2", "1 2 3 4", "Error"], answer: "1 2 3" },
  { question: "i=0\nwhile i<3:\n print(i)\n i+=1", options: ["0 1 2", "1 2 3", "Error", "Nothing"], answer: "0 1 2" },

  // ---------- FUNCTIONS ----------
  { question: "def add(a,b): return a+b\nprint(add(2,3))", options: ["5", "23", "Error", "None"], answer: "5" },
  { question: "def f(): pass\nprint(f())", options: ["None", "0", "Error", "undefined"], answer: "None" },

  // ---------- STRINGS ----------
  { question: "print('hello'.upper())", options: ["HELLO", "hello", "Error", "None"], answer: "HELLO" },
  { question: "print('HELLO'.lower())", options: ["hello", "HELLO", "Error", "None"], answer: "hello" },

  // ---------- TYPE CONVERSION ----------
  { question: "print(int('5') + 2)", options: ["7", "52", "Error", "None"], answer: "7" },
  { question: "print(str(5) + '2')", options: ["52", "7", "Error", "None"], answer: "52" },

  // ---------- LOGIC ----------
  { question: "Factorial of 4?", options: ["24", "12", "16", "20"], answer: "24" },
  { question: "Prime number?", options: ["4", "6", "7", "9"], answer: "7" },
  { question: "Sum of digits 123?", options: ["6", "5", "4", "Error"], answer: "6" },

  // ---------- DICTIONARY ----------
  { question: "d={'a':1,'b':2}; print(d['a'])", options: ["1", "2", "Error", "None"], answer: "1" },
  { question: "d={'a':1}; print(d.get('b'))", options: ["None", "Error", "0", "1"], answer: "None" },

  // ---------- TUPLES ----------
  { question: "t=(1,2,3); print(len(t))", options: ["3", "2", "Error", "4"], answer: "3" },

  // ---------- SET ----------
  { question: "s={1,1,2}; print(len(s))", options: ["2", "3", "1", "Error"], answer: "2" },

  // ---------- BOOLEAN ----------
  { question: "print(bool(0))", options: ["False", "True", "0", "Error"], answer: "False" },
  { question: "print(bool(1))", options: ["True", "False", "1", "Error"], answer: "True" },

  // ---------- EXCEPTION ----------
  { question: "try:\n print(1/0)\nexcept:\n print('Error')", options: ["Error", "Crash", "0", "None"], answer: "Error" },
{ question: "a=[1,2,3]; print(a[-1])", options: ["3", "1", "Error", "2"], answer: "3" },
  { question: "a=[1,2,3]; print(a[1])", options: ["1", "2", "3", "Error"], answer: "2" },
  { question: "a=[1,2,3]; a[1]=5; print(a)", options: ["[1,5,3]", "[5,2,3]", "[1,2,3]", "Error"], answer: "[1,5,3]" },
  { question: "a=[1,2,3]; print(a[::-1])", options: ["[3,2,1]", "[1,2,3]", "Error", "[2,1,3]"], answer: "[3,2,1]" },

  // ---------- STRINGS ----------
  { question: "print('abc'[0])", options: ["a", "b", "c", "Error"], answer: "a" },
  { question: "print('abc'[-1])", options: ["c", "a", "b", "Error"], answer: "c" },
  { question: "print('abc' * 2)", options: ["abcabc", "abc", "Error", "2abc"], answer: "abcabc" },

  // ---------- LOOPS ----------
  { question: "for i in range(2,5): print(i)", options: ["2 3 4", "1 2 3", "2 3 4 5", "Error"], answer: "2 3 4" },
  { question: "for i in range(5,2,-1): print(i)", options: ["5 4 3", "2 3 4", "Error", "5 4 3 2"], answer: "5 4 3" },

  // ---------- FUNCTIONS ----------
  { question: "def f(x=5): return x\nprint(f())", options: ["5", "Error", "None", "0"], answer: "5" },
  { question: "def f(x): return x*2\nprint(f(3))", options: ["6", "3", "Error", "None"], answer: "6" },

  // ---------- GLOBAL / LOCAL ----------
  { question: "x=10\ndef f():\n x=5\nf(); print(x)", options: ["10", "5", "Error", "None"], answer: "10" },

  // ---------- BOOLEAN ----------
  { question: "print(5>3 and 2>1)", options: ["True", "False", "Error", "None"], answer: "True" },
  { question: "print(5>3 or 2<1)", options: ["True", "False", "Error", "None"], answer: "True" },

  // ---------- DICTIONARY ----------
  { question: "d={'a':1}; d['b']=2; print(d)", options: ["{'a':1,'b':2}", "Error", "{'b':2}", "None"], answer: "{'a':1,'b':2}" },
  { question: "d={'a':1}; print('a' in d)", options: ["True", "False", "Error", "None"], answer: "True" },

  // ---------- SET ----------
  { question: "s={1,2,3}; s.add(4); print(s)", options: ["{1,2,3,4}", "Error", "{4}", "None"], answer: "{1,2,3,4}" },
  { question: "s={1,2}; print(2 in s)", options: ["True", "False", "Error", "None"], answer: "True" },

  // ---------- TUPLE ----------
  { question: "t=(1,2,3); print(t[0])", options: ["1", "2", "3", "Error"], answer: "1" },
  { question: "t=(1,2); t[0]=5", options: ["Error", "Works", "None", "1"], answer: "Error" },

  // ---------- EXCEPTION ----------
  { question: "try:\n print(10/0)\nexcept ZeroDivisionError:\n print('Error')", options: ["Error", "Crash", "0", "None"], answer: "Error" },

  // ---------- LIST COMPREHENSION ----------
  { question: "[i for i in range(3)]", options: ["[0,1,2]", "[1,2,3]", "Error", "[3,2,1]"], answer: "[0,1,2]" },
  { question: "[i*i for i in range(3)]", options: ["[0,1,4]", "[1,4,9]", "Error", "[0,1,2]"], answer: "[0,1,4]" },

  // ---------- STRING METHODS ----------
  { question: "print('hello'.replace('h','y'))", options: ["yello", "hello", "Error", "None"], answer: "yello" },
  { question: "print('a,b,c'.split(','))", options: ["['a','b','c']", "abc", "Error", "None"], answer: "['a','b','c']" },

  // ---------- TYPE ----------
  { question: "print(type([]))", options: ["list", "dict", "tuple", "set"], answer: "list" },
  { question: "print(type({}))", options: ["dict", "set", "list", "tuple"], answer: "dict" },

  // ---------- IDENTITY ----------
  { question: "a=[1,2]; b=a; print(a is b)", options: ["True", "False", "Error", "None"], answer: "True" },

  // ---------- NONE ----------
  { question: "print(None == None)", options: ["True", "False", "Error", "None"], answer: "True" },

  // ---------- LAMBDA ----------
  { question: "f=lambda x:x*2; print(f(3))", options: ["6", "3", "Error", "None"], answer: "6" },

  // ---------- ZIP ----------
  { question: "list(zip([1,2],[3,4]))", options: ["[(1,3),(2,4)]", "[1,2,3,4]", "Error", "None"], answer: "[(1,3),(2,4)]" },

  // ---------- ENUMERATE ----------
  { question: "list(enumerate(['a','b']))", options: ["[(0,'a'),(1,'b')]", "['a','b']", "Error", "None"], answer: "[(0,'a'),(1,'b')]" },
{ question: "print('Python'[1:4])", options: ["yth", "Pyt", "tho", "Error"], answer: "yth" },
  { question: "print('Python'[::-1])", options: ["nohtyP", "Python", "Error", "tyPnoh"], answer: "nohtyP" },

  // ---------- LIST ----------
  { question: "a=[1,2,3]; b=a.copy(); b.append(4); print(a)", options: ["[1,2,3]", "[1,2,3,4]", "Error", "None"], answer: "[1,2,3]" },
  { question: "a=[1,2,3]; b=a; b.append(4); print(a)", options: ["[1,2,3,4]", "[1,2,3]", "Error", "None"], answer: "[1,2,3,4]" },

  // ---------- SORT ----------
  { question: "a=[3,1,2]; a.sort(); print(a)", options: ["[1,2,3]", "[3,1,2]", "Error", "None"], answer: "[1,2,3]" },
  { question: "a=[3,1,2]; print(sorted(a))", options: ["[1,2,3]", "[3,1,2]", "Error", "None"], answer: "[1,2,3]" },

  // ---------- BOOLEAN ----------
  { question: "print(True + True)", options: ["2", "True", "Error", "None"], answer: "2" },
  { question: "print(False + True)", options: ["1", "True", "Error", "None"], answer: "1" },

  // ---------- RANGE ----------
  { question: "list(range(0,5,2))", options: ["[0,2,4]", "[1,3,5]", "Error", "[0,1,2]"], answer: "[0,2,4]" },

  // ---------- FUNCTIONS ----------
  { question: "def f(a,b=2): return a+b\nprint(f(3))", options: ["5", "3", "Error", "None"], answer: "5" },
  { question: "def f(a,b=2): return a+b\nprint(f(3,4))", options: ["7", "5", "Error", "None"], answer: "7" },

  // ---------- GLOBAL ----------
  { question: "x=10\ndef f():\n global x\n x=5\nf(); print(x)", options: ["5", "10", "Error", "None"], answer: "5" },

  // ---------- INPUT ----------
  { question: "input() returns?", options: ["string", "int", "float", "bool"], answer: "string" },

  // ---------- MAP ----------
  { question: "list(map(lambda x:x*2,[1,2,3]))", options: ["[2,4,6]", "[1,2,3]", "Error", "None"], answer: "[2,4,6]" },

  // ---------- FILTER ----------
  { question: "list(filter(lambda x:x>1,[1,2,3]))", options: ["[2,3]", "[1,2,3]", "Error", "None"], answer: "[2,3]" },

  // ---------- REDUCE ----------
  { question: "from functools import reduce\nreduce(lambda a,b:a+b,[1,2,3])", options: ["6", "3", "Error", "None"], answer: "6" },

  // ---------- ANY ALL ----------
  { question: "any([False,True,False])", options: ["True", "False", "Error", "None"], answer: "True" },
  { question: "all([True,True,False])", options: ["False", "True", "Error", "None"], answer: "False" },

  // ---------- STRING ----------
  { question: "print('abc'.find('b'))", options: ["1", "2", "0", "-1"], answer: "1" },
  { question: "print('abc'.find('x'))", options: ["-1", "Error", "0", "None"], answer: "-1" },

  // ---------- LIST ----------
  { question: "a=[1,2,3]; print(sum(a))", options: ["6", "5", "Error", "None"], answer: "6" },
  { question: "a=[1,2,3]; print(max(a))", options: ["3", "1", "Error", "None"], answer: "3" },

  // ---------- DICT ----------
  { question: "d={'a':1,'b':2}; print(len(d))", options: ["2", "1", "Error", "None"], answer: "2" },
  { question: "d={'a':1}; print(d.keys())", options: ["dict_keys(['a'])", "['a']", "Error", "None"], answer: "dict_keys(['a'])" },

  // ---------- SET ----------
  { question: "print(set([1,2,2,3]))", options: ["{1,2,3}", "[1,2,3]", "Error", "None"], answer: "{1,2,3}" },

  // ---------- FILE ----------
  { question: "open('file.txt','r') mode?", options: ["read", "write", "append", "binary"], answer: "read" },

  // ---------- CLASS ----------
  { question: "class A:\n pass\na=A()\nprint(isinstance(a,A))", options: ["True", "False", "Error", "None"], answer: "True" },

  // ---------- INHERITANCE ----------
  { question: "class A: pass\nclass B(A): pass\nb=B(); print(isinstance(b,A))", options: ["True", "False", "Error", "None"], answer: "True" },

  // ---------- STRING ----------
  { question: "print('hello'.count('l'))", options: ["2", "1", "Error", "None"], answer: "2" },

  // ---------- ID ----------
  { question: "a=10; b=10; print(a is b)", options: ["True", "False", "Error", "None"], answer: "True" },

  // ---------- MUTABLE ----------
  { question: "a=[1]; b=a; b[0]=5; print(a)", options: ["[5]", "[1]", "Error", "None"], answer: "[5]" },

  // ---------- IMMUTABLE ----------
  { question: "a=5; b=a; b=10; print(a)", options: ["5", "10", "Error", "None"], answer: "5" },

  // ---------- BREAK ----------
  { question: "for i in range(5):\n if i==2: break\n print(i)", options: ["0 1", "0 1 2", "Error", "None"], answer: "0 1" },

  // ---------- CONTINUE ----------
  { question: "for i in range(3):\n if i==1: continue\n print(i)", options: ["0 2", "0 1 2", "Error", "None"], answer: "0 2" },

  // ---------- PASS ----------
  { question: "pass keyword?", options: ["does nothing", "break loop", "error", "None"], answer: "does nothing" },

  // ---------- TYPE ----------
  { question: "print(type(True))", options: ["bool", "int", "str", "Error"], answer: "bool" },

  // ---------- IMPORT ----------
  { question: "import math; math.sqrt(16)", options: ["4", "16", "Error", "None"], answer: "4" },

];

// 🔥 RANDOM FUNCTION
function getRandomQuestions(all, count) {
  const shuffled = [...all].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

export default function CodingTest() {
  const [randomQuestions, setRandomQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    setRandomQuestions(getRandomQuestions(questions, 10));
  }, []);

  // ✅ SAVE SCORE FUNCTION
  const saveCodingScore = async (finalScore) => {
    try {
      await fetch("/api/save-coding-score", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          score: finalScore,
          total: randomQuestions.length,
        }),
      });

      console.log("Coding score saved!");
    } catch (error) {
      console.error("Error saving score:", error);
    }
  };

  if (randomQuestions.length === 0) {
    return <p style={{ color: "white" }}>Loading test...</p>;
  }

  const handleNext = () => {
    let newScore = score;

    if (selected === randomQuestions[index].answer) {
      newScore = score + 1;
      setScore(newScore);
    }

    setSelected(null);

    if (index + 1 < randomQuestions.length) {
      setIndex(index + 1);
    } else {
      setFinished(true);

      // ✅ SAVE FINAL SCORE HERE
      saveCodingScore(newScore);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        {!finished ? (
          <>
            <h2 style={styles.title}>💻 Coding Assessment</h2>

            <div style={styles.progressBar}>
              <div
                style={{
                  ...styles.progressFill,
                  width: `${((index + 1) / randomQuestions.length) * 100}%`,
                }}
              />
            </div>

            <p style={styles.progressText}>
              Question {index + 1} of {randomQuestions.length}
            </p>

            <div style={styles.codeBox}>
              <pre style={styles.codeText}>
                {randomQuestions[index].question}
              </pre>
            </div>

            <div style={styles.options}>
              {randomQuestions[index].options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => setSelected(opt)}
                  style={{
                    ...styles.button,
                    border:
                      selected === opt
                        ? "2px solid #3b82f6"
                        : "2px solid transparent",
                  }}
                >
                  {opt}
                </button>
              ))}
            </div>

            <button
              style={styles.nextBtn}
              onClick={handleNext}
              disabled={!selected}
            >
              Next →
            </button>
          </>
        ) : (
          <div style={styles.result}>
            <h2>🎉 Test Completed</h2>
            <h1 style={{ fontSize: "40px" }}>
              {score} / {randomQuestions.length}
            </h1>

            <button
              style={styles.restart}
              onClick={() => {
                setIndex(0);
                setScore(0);
                setFinished(false);
                setRandomQuestions(getRandomQuestions(questions, 10));
              }}
            >
              Restart
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    background: "linear-gradient(135deg, #0f172a, #020617)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "#fff",
    fontFamily: "sans-serif",
  },
  card: {
    width: "500px",
    padding: "30px",
    borderRadius: "20px",
    background: "rgba(255,255,255,0.05)",
    backdropFilter: "blur(20px)",
    boxShadow: "0 25px 50px rgba(0,0,0,0.8)",
  },
  title: {
    textAlign: "center",
    marginBottom: "15px",
    fontSize: "22px",
  },
  progressBar: {
    height: "6px",
    background: "#1e293b",
    borderRadius: "10px",
    overflow: "hidden",
    marginBottom: "10px",
  },
  progressFill: {
    height: "100%",
    background: "linear-gradient(to right, #22c55e, #3b82f6)",
  },
  progressText: {
    fontSize: "13px",
    color: "#94a3b8",
    marginBottom: "20px",
  },
  codeBox: {
    background: "#020617",
    padding: "15px",
    borderRadius: "10px",
    marginBottom: "20px",
    border: "1px solid #1e293b",
  },
  codeText: {
    margin: 0,
    fontFamily: "monospace",
    fontSize: "14px",
    whiteSpace: "pre-wrap",
    color: "#38bdf8",
  },
  options: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  button: {
    padding: "12px",
    borderRadius: "10px",
    background: "#0f172a",
    color: "#fff",
    cursor: "pointer",
  },
  nextBtn: {
    marginTop: "20px",
    width: "100%",
    padding: "12px",
    borderRadius: "12px",
    border: "none",
    background: "linear-gradient(to right, #22c55e, #3b82f6)",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
  },
  result: {
    textAlign: "center",
  },
  restart: {
    marginTop: "20px",
    padding: "10px 20px",
    borderRadius: "10px",
    border: "none",
    background: "#3b82f6",
    color: "#fff",
    cursor: "pointer",
  },
};