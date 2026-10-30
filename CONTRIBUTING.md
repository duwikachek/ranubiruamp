# Contributing to RetroAmp

Terima kasih atas minat Anda untuk berkontribusi pada RetroAmp! 🎵

## 📋 Daftar Isi

- [Code of Conduct](#code-of-conduct)
- [Cara Berkontribusi](#cara-berkontribusi)
- [Development Setup](#development-setup)
- [Coding Standards](#coding-standards)
- [Commit Guidelines](#commit-guidelines)
- [Pull Request Process](#pull-request-process)

## Code of Conduct

Project ini mengadopsi kode etik yang diharapkan dari semua kontributor:

- Bersikap hormat dan inklusif
- Menerima kritik yang konstruktif
- Fokus pada apa yang terbaik untuk komunitas
- Menunjukkan empati terhadap anggota komunitas lainnya

## Cara Berkontribusi

### 🐛 Melaporkan Bug

Sebelum membuat issue baru:

1. **Cek existing issues** - Bug mungkin sudah dilaporkan
2. **Gunakan template issue** - Sediakan informasi yang lengkap:
   - Deskripsi bug yang jelas
   - Steps to reproduce
   - Expected vs actual behavior
   - Browser dan versi
   - Screenshots jika relevan
   - Console errors (jika ada)

### ✨ Mengusulkan Feature Baru

1. Buka issue dengan label `enhancement`
2. Jelaskan feature yang diusulkan
3. Berikan use case dan contoh
4. Diskusikan dengan maintainer sebelum implementasi

### 🔧 Memperbaiki Bug atau Implementasi Feature

1. Fork repository
2. Create branch dari `main`
3. Implementasi perubahan
4. Test perubahan secara menyeluruh
5. Submit pull request

## Development Setup

### Prerequisites

- Browser modern (Chrome 90+, Firefox 88+, Safari 14+)
- Git
- Text editor (VS Code recommended)
- Node.js 14+ (optional, untuk development server)

### Setup Instructions

```bash
# Clone repository
git clone https://github.com/yourusername/retroamp.git
cd retroamp

# Install dependencies (optional)
npm install

# Run development server
npm start
# atau
python -m http.server 8000

# Open browser
http://localhost:8080
```

### Project Structure

```
src/
├── js/
│   ├── audio-player.js       # Audio engine
│   ├── equalizer.js          # EQ implementation
│   ├── spectrum-visualizer.js # Visualizer
│   ├── ui-controller.js      # UI handlers
│   └── app.js                # Main app
└── css/
    └── (inline in index.html)
```

## Coding Standards

### JavaScript

**Style Guide:**
- Gunakan ES6+ syntax
- 2 spaces untuk indentation
- Semicolons required
- Single quotes untuk strings
- Meaningful variable names

**Contoh:**

```javascript
// ✅ Good
class AudioPlayer {
  constructor() {
    this.playlist = [];
    this.currentIndex = 0;
  }
  
  play() {
    if (this.playlist.length === 0) {
      console.warn('Playlist is empty');
      return;
    }
    // ...
  }
}

// ❌ Bad
class audio_player{
constructor(){
this.Playlist=[]
this.current_index=0
}
play(){
if(this.Playlist.length==0){
console.warn("Playlist is empty")
return
}
}
}
```

### CSS

- Gunakan Tailwind utility classes ketika memungkinkan
- Custom CSS hanya untuk yang tidak bisa dicapai dengan Tailwind
- Gunakan CSS variables untuk theme values
- BEM naming convention untuk custom classes

### HTML

- Semantic HTML elements
- Accessibility attributes (aria-label, role, etc.)
- Meaningful id dan class names
- Proper indentation

## Commit Guidelines

Gunakan **Conventional Commits** format:

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- `feat`: Feature baru
- `fix`: Bug fix
- `docs`: Perubahan dokumentasi
- `style`: Format kode (tidak mengubah logic)
- `refactor`: Refactor kode
- `perf`: Performance improvement
- `test`: Menambah/update tests
- `chore`: Maintenance tasks

### Examples

```bash
# Feature baru
feat(equalizer): add 31-band mode

# Bug fix
fix(player): resolve seek bar stuttering issue

# Documentation
docs(readme): update installation instructions

# Refactor
refactor(ui): simplify event binding logic

# Style
style(equalizer): format code with prettier
```

## Pull Request Process

### Before Submitting

1. **Test thoroughly**
   - Test di multiple browsers
   - Test semua fitur yang terpengaruh
   - Cek console untuk errors

2. **Code quality**
   - Remove console.log statements
   - Remove commented code
   - Clean up unused imports/variables

3. **Documentation**
   - Update README jika ada perubahan API
   - Add JSDoc comments untuk function baru
   - Update CHANGELOG

### PR Template

Ketika submit PR, sertakan:

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
Describe testing you performed

## Screenshots (if applicable)
Add screenshots for UI changes

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-reviewed code
- [ ] Commented complex code
- [ ] Documentation updated
- [ ] No new warnings
- [ ] Tested in multiple browsers
```

### Review Process

1. Maintainer akan review dalam 2-3 hari
2. Respond ke feedback dengan perubahan atau diskusi
3. Once approved, PR akan di-merge
4. Delete branch setelah merge

## Development Tips

### Debugging

```javascript
// Enable debug mode
localStorage.setItem('debug', 'true');

// View audio events
document.addEventListener('audioplayer:timeUpdate', (e) => {
  console.log('Time:', e.detail.currentTime);
});

// View EQ events
document.addEventListener('equalizer:bandChanged', (e) => {
  console.log('Band changed:', e.detail);
});
```

### Testing Audio

Untuk testing, gunakan audio files bebas copyright:

- [FreePD](https://freepd.com/)
- [Free Music Archive](https://freemusicarchive.org/)
- [ccMixter](https://ccmixter.org/)

### Browser DevTools

- **Sources panel**: Set breakpoints
- **Console**: Monitor events
- **Network**: Check audio loading
- **Performance**: Profile playback

## Questions?

- Open an issue dengan label `question`
- Join diskusi di [Discussions](https://github.com/yourusername/retroamp/discussions)
- Email: retroamp@example.com

## Recognition

Contributors akan dicantumkan dalam:
- README Contributors section
- Release notes
- Project credits

Terima kasih atas kontribusi Anda! 🙏
