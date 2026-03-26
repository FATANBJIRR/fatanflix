import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:fatanflix/main.dart';
import 'package:fatanflix/game_data.dart';

void main() {
  testWidgets('Main menu shows the title', (WidgetTester tester) async {
    await tester.pumpWidget(const MafiaGameApp());

    // Default language is English
    expect(find.text(GameData.localizedStrings['en']!['title']!), findsOneWidget);
    expect(find.text(GameData.localizedStrings['en']!['start']!), findsOneWidget);
  });

  testWidgets('Language switch test', (WidgetTester tester) async {
    await tester.pumpWidget(const MafiaGameApp());

    // Switch to Chinese
    await tester.tap(find.text('中文'));
    await tester.pump();

    expect(find.text(GameData.localizedStrings['zh']!['title']!), findsOneWidget);
    expect(find.text(GameData.localizedStrings['zh']!['start']!), findsOneWidget);

    // Switch to Indonesian
    await tester.tap(find.text('ID'));
    await tester.pump();

    expect(find.text(GameData.localizedStrings['id']!['title']!), findsOneWidget);
  });
}
