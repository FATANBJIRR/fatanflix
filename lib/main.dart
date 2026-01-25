import 'package:flutter/material.dart';
import 'game_data.dart';

void main() {
  runApp(const MafiaGameApp());
}

class MafiaGameApp extends StatefulWidget {
  const MafiaGameApp({super.key});

  @override
  State<MafiaGameApp> createState() => _MafiaGameAppState();
}

class _MafiaGameAppState extends State<MafiaGameApp> {
  String _language = 'en';

  void setLanguage(String lang) {
    setState(() {
      _language = lang;
    });
  }

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'The Silent Dragon',
      theme: ThemeData.dark(useMaterial3: true).copyWith(
        scaffoldBackgroundColor: Colors.black,
        primaryColor: Colors.redAccent,
      ),
      home: MainMenu(language: _language, onLanguageChange: setLanguage),
      debugShowCheckedModeBanner: false,
    );
  }
}

class MainMenu extends StatelessWidget {
  final String language;
  final Function(String) onLanguageChange;

  const MainMenu({super.key, required this.language, required this.onLanguageChange});

  @override
  Widget build(BuildContext context) {
    final strings = GameData.localizedStrings[language]!;

    return Scaffold(
      body: Container(
        decoration: const BoxDecoration(
          image: DecorationImage(
            image: AssetImage('assets/images/movie3.jpg'),
            fit: BoxFit.cover,
            opacity: 0.4,
          ),
        ),
        child: Center(
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Text(
                strings['title']!,
                style: const TextStyle(fontSize: 42, fontWeight: FontWeight.bold, color: Colors.redAccent, letterSpacing: 2),
                textAlign: TextAlign.center,
              ),
              const SizedBox(height: 50),
              ElevatedButton(
                onPressed: () {
                  Navigator.push(context, MaterialPageRoute(builder: (_) => GameScreen(language: language)));
                },
                style: ElevatedButton.styleFrom(
                  backgroundColor: Colors.redAccent,
                  foregroundColor: Colors.white,
                  padding: const EdgeInsets.symmetric(horizontal: 50, vertical: 15),
                ),
                child: Text(strings['start']!, style: const TextStyle(fontSize: 20)),
              ),
              const SizedBox(height: 30),
              Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  _langButton('EN', 'en'),
                  _langButton('中文', 'zh'),
                  _langButton('MS', 'ms'),
                  _langButton('ID', 'id'),
                ],
              )
            ],
          ),
        ),
      ),
    );
  }

  Widget _langButton(String label, String code) {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 5),
      child: OutlinedButton(
        onPressed: () => onLanguageChange(code),
        style: OutlinedButton.styleFrom(
          side: BorderSide(color: language == code ? Colors.redAccent : Colors.white),
          foregroundColor: language == code ? Colors.redAccent : Colors.white,
        ),
        child: Text(label),
      ),
    );
  }
}

class GameScreen extends StatefulWidget {
  final String language;
  const GameScreen({super.key, required this.language});

  @override
  State<GameScreen> createState() => _GameScreenState();
}

class _GameScreenState extends State<GameScreen> {
  int _currentScene = 1;
  bool _isFinished = false;

  void _nextScene() {
    setState(() {
      if (_currentScene < 3) {
        _currentScene++;
      } else {
        _isFinished = true;
      }
    });
  }

  @override
  Widget build(BuildContext context) {
    final strings = GameData.localizedStrings[widget.language]!;

    if (_isFinished) {
      return Scaffold(
        body: Center(
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              const Icon(Icons.workspace_premium, size: 100, color: Colors.amber),
              const SizedBox(height: 20),
              Text(strings['end']!, style: const TextStyle(fontSize: 24), textAlign: TextAlign.center),
              const SizedBox(height: 40),
              ElevatedButton(
                onPressed: () => Navigator.pop(context),
                child: Text(strings['restart']!),
              )
            ],
          ),
        ),
      );
    }

    return Scaffold(
      body: Stack(
        children: [
          Positioned.fill(
            child: Image.asset(
              GameData.sceneImages[_currentScene]!,
              fit: BoxFit.cover,
            ),
          ),
          Positioned.fill(
            child: Container(
              decoration: BoxDecoration(
                gradient: LinearGradient(
                  begin: Alignment.topCenter,
                  end: Alignment.bottomCenter,
                  colors: [Colors.transparent, Colors.black.withOpacity(0.8)],
                ),
              ),
            ),
          ),
          Padding(
            padding: const EdgeInsets.all(20.0),
            child: Column(
              mainAxisAlignment: MainAxisAlignment.end,
              children: [
                Container(
                  padding: const EdgeInsets.all(20),
                  decoration: BoxDecoration(
                    color: Colors.black.withOpacity(0.7),
                    borderRadius: BorderRadius.circular(15),
                    border: Border.all(color: Colors.redAccent.withOpacity(0.5)),
                  ),
                  child: Column(
                    children: [
                      Text(
                        strings['scene$_currentScene']!,
                        style: const TextStyle(fontSize: 18, height: 1.5),
                      ),
                      const SizedBox(height: 20),
                      if (_currentScene == 1) ...[
                        _choiceButton(strings['choice1_1']!, _nextScene),
                        const SizedBox(height: 10),
                        _choiceButton(strings['choice1_2']!, _nextScene),
                      ] else if (_currentScene == 2) ...[
                        _choiceButton(strings['choice2_1']!, _nextScene),
                        const SizedBox(height: 10),
                        _choiceButton(strings['choice2_2']!, _nextScene),
                      ] else ...[
                        _choiceButton(strings['restart']!, _nextScene),
                      ]
                    ],
                  ),
                ),
                const SizedBox(height: 20),
              ],
            ),
          ),
          SafeArea(
            child: IconButton(
              icon: const Icon(Icons.arrow_back, color: Colors.white),
              onPressed: () => Navigator.pop(context),
            ),
          )
        ],
      ),
    );
  }

  Widget _choiceButton(String text, VoidCallback onPressed) {
    return SizedBox(
      width: double.infinity,
      child: ElevatedButton(
        onPressed: onPressed,
        style: ElevatedButton.styleFrom(
          backgroundColor: Colors.white.withOpacity(0.1),
          foregroundColor: Colors.white,
          side: const BorderSide(color: Colors.white54),
        ),
        child: Text(text),
      ),
    );
  }
}
